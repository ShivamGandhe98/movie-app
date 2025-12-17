// src/lib/stores/auth.js
/**
 * Authentication Store
 * Manages user authentication state including login, signup, and logout functionality
 * Stores user data and authentication status in localStorage for persistence
 */

import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Initialize auth state from localStorage if available
 */
function createAuthStore() {
	const initialState = {
		isAuthenticated: false,
		user: null
	};

	// Load from localStorage if in browser
	if (browser) {
		const storedAuth = localStorage.getItem('auth');
		if (storedAuth) {
			try {
				const parsed = JSON.parse(storedAuth);
				initialState.isAuthenticated = parsed.isAuthenticated;
				initialState.user = parsed.user;
			} catch (e) {
				console.error('Error parsing stored auth:', e);
			}
		}
	}

	const { subscribe, set, update } = writable(initialState);

	return {
		subscribe,
		
		/**
		 * Login a user with email and password
		 * @param {string} email - User's email
		 * @param {string} password - User's password
		 * @returns {boolean} - Success status
		 */
		login: (email, password) => {
			if (!browser) return false;

			// Get users from localStorage
			const usersData = localStorage.getItem('users');
			const users = usersData ? JSON.parse(usersData) : [];

			// Find user with matching email and password
			const user = users.find(u => u.email === email && u.password === password);

			if (user) {
				const authState = {
					isAuthenticated: true,
					user: {
						id: user.id,
						email: user.email,
						name: user.name
					}
				};
				
				set(authState);
				localStorage.setItem('auth', JSON.stringify(authState));
				return true;
			}

			return false;
		},

		/**
		 * Sign up a new user
		 * @param {string} name - User's name
		 * @param {string} email - User's email
		 * @param {string} password - User's password
		 * @returns {Object} - Result object with success status and message
		 */
		signup: (name, email, password) => {
			if (!browser) return { success: false, message: 'Not in browser' };

			// Get existing users
			const usersData = localStorage.getItem('users');
			const users = usersData ? JSON.parse(usersData) : [];

			// Check if user already exists
			if (users.find(u => u.email === email)) {
				return { success: false, message: 'User already exists' };
			}

			// Create new user
			const newUser = {
				id: Date.now().toString(),
				name,
				email,
				password
			};

			users.push(newUser);
			localStorage.setItem('users', JSON.stringify(users));

			// Auto-login after signup
			const authState = {
				isAuthenticated: true,
				user: {
					id: newUser.id,
					email: newUser.email,
					name: newUser.name
				}
			};

			set(authState);
			localStorage.setItem('auth', JSON.stringify(authState));

			return { success: true, message: 'Account created successfully' };
		},

		/**
		 * Logout the current user
		 */
		logout: () => {
			const authState = {
				isAuthenticated: false,
				user: null
			};
			
			set(authState);
			
			if (browser) {
				localStorage.setItem('auth', JSON.stringify(authState));
			}
		}
	};
}

export const authStore = createAuthStore();

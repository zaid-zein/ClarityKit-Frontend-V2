// The key used for the user authentication token in cookies.
export const USER_COOKIE_KEY = '__clarity_kit_token' as const;

// List of strings representing the routes that require authentication.
// Make sure it's always in sync with "@/middleware.ts" config matcher
export const AUTH_GUARD = ['/preprocessing/', '/profile/'] as const;

// List of strings representing the routes that require only non-authentication
// Make sure it's always in sync with "@/middleware.ts" config matcher
export const USER_GUARD = ['/login/', '/register/', '/forget-password/', '/verification/'] as const;

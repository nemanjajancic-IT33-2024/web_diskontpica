// Base URL — u development-u ide na lokalni backend, u produkciji na pravi server
export const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const PRODUCTS_URL  = `${BASE_URL}/api/products`;
export const USERS_URL     = `${BASE_URL}/api/users`;
export const ORDERS_URL    = `${BASE_URL}/api/orders`;
export const UPLOAD_URL    = `${BASE_URL}/api/upload`;
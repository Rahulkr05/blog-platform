import apiClient from './client';

// auth.py
export const signupUser = (data) => apiClient.post('/signup/', data);
export const loginUser = (data) => apiClient.post('/login/', data);

// posts.py
export const fetchPosts = () => apiClient.get('/posts/');
export const createPost = (data) => apiClient.post('/posts/', data);
export const updatePost = (postId, data) => apiClient.put(`/posts/${postId}/`, data);
export const deletePost = (postId) => apiClient.delete(`/posts/${postId}/`);

// users.py
export const fetchUsers = () => apiClient.get('/users/');
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const endpoints = {
    health: '/health',
    users: '/users',
    surveys: '/surveys',
    scores: '/scores',
    analytics: '/analytics',
};

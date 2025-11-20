
export class HTTPUtils {
    private static BASE_URL = 'http://localhost:3000/api';

    private static async request<T>(endpoint: string, method: string, body?: any): Promise<T> {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
        };

        const config: RequestInit = {
            method,
            headers,
            credentials: 'include', // Important for cookies
        };

        if (body) {
            config.body = JSON.stringify(body);
        }

        const response = await fetch(`${this.BASE_URL}${endpoint}`, config);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return response.json();
    }

    static async get<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, 'GET');
    }

    static async post<T>(endpoint: string, body: any): Promise<T> {
        return this.request<T>(endpoint, 'POST', body);
    }
}

import { ProductFormData, ApiResponse, Category, Unit } from './types';

const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function createProduct(data: ProductFormData): Promise<ApiResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/nomenclature/?token=${API_TOKEN}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify([data]),
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const result = await response.json();

        return {
            success: true,
            message: 'Product created successfully',
            data: result[0] || data,
        };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return {
            success: false,
            error: errorMessage,
        };
    }
}

export async function fetchCategories(): Promise<{ count: number; result: Category[] }> {
    try {
        const response = await fetch(`${API_BASE_URL}/categories/?token=${API_TOKEN}`);
        if (!response.ok) throw new Error('Failed to fetch categories');
        return await response.json();
    } catch (error) {
        console.error('Categories fetch error:', error);
        return { count: 0, result: [] };
    }
}

export async function fetchUnits(): Promise<{ count: number; result: Unit[] }> {
    try {
        const response = await fetch(`${API_BASE_URL}/units/?token=${API_TOKEN}`);
        if (!response.ok) throw new Error('Failed to fetch units');
        return await response.json();
    } catch (error) {
        console.error('Units fetch error:', error);
        return { count: 0, result: [] };
    }
}

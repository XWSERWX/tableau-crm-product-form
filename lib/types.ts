export interface ProductFormData {
    name: string;
    type: 'product';
    description_short: string;
    description_long: string;
    code: string;
    unit?: number | null;
    category?: number | null;
    cashback_type?: 'lcard_cashback' | string;
    seo_title: string;
    seo_description: string;
    seo_keywords: string | string[];
    global_category_id?: number | null;
    marketplace_price?: number | null;
    chatting_percent: number;
    address?: string;
    latitude?: number | null;
    longitude?: number | null;
}

export interface ApiResponse {
    success: boolean;
    message?: string;
    data?: ProductFormData;
    error?: string;
}

export interface AIGenerationResult {
    seo_title?: string;
    seo_description?: string;
    seo_keywords?: string[];
    description_short?: string;
    description_long?: string;
    name?: string;
    category?: number;
}

export interface Category {
    id: number;
    name: string;
}

export interface Unit {
    id: number;
    name: string;
    short_name?: string;
}

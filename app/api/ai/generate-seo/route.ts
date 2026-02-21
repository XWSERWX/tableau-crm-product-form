import { NextRequest, NextResponse } from 'next/server';
import { AIGenerationResult } from '@/lib/types';

export async function POST(request: NextRequest) {
    try {
        const { productName } = await request.json();

        if (!productName) {
            return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
        }

        const seoTitle = `${productName} - Купить по лучшей цене на маркетплейсе`;
        const seoDescription = `${productName}. Описание товара, характеристики, цены и доставка. Купить в интернет-магазине с гарантией.`;
        const seoKeywords = [
            productName.toLowerCase(),
            `купить ${productName.toLowerCase()}`,
            `${productName.toLowerCase()} цена`,
            `${productName.toLowerCase()} доставка`,
            'маркетплейс',
        ];

        const result: Partial<AIGenerationResult> = {
            seo_title: seoTitle.substring(0, 60),
            seo_description: seoDescription.substring(0, 160),
            seo_keywords: seoKeywords,
        };

        return NextResponse.json(result);
    } catch (error) {
        console.error('SEO generation error:', error);
        return NextResponse.json({ error: 'Failed to generate SEO' }, { status: 500 });
    }
}

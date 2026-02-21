import { AIGenerationResult } from './types';

export async function generateSEOFromProductName(
    productName: string,
): Promise<Partial<AIGenerationResult>> {
    try {
        const response = await fetch('/api/ai/generate-seo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productName }),
        });

        if (!response.ok) throw new Error('Failed to generate SEO');
        return await response.json();
    } catch (error) {
        console.error('SEO Generation error:', error);
        return generateSEOFallback(productName);
    }
}

export async function generateDescriptions(
    productName: string,
    category?: string,
): Promise<Partial<AIGenerationResult>> {
    try {
        const response = await fetch('/api/ai/generate-descriptions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productName, category }),
        });

        if (!response.ok) throw new Error('Failed to generate descriptions');
        return await response.json();
    } catch (error) {
        console.error('Description Generation error:', error);
        return generateDescriptionsFallback(productName);
    }
}

export async function suggestCategory(productName: string): Promise<number | null> {
    try {
        const response = await fetch('/api/ai/suggest-category', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productName }),
        });

        if (!response.ok) throw new Error('Failed to suggest category');
        const data = await response.json();
        return data.categoryId || null;
    } catch (error) {
        console.error('Category suggestion error:', error);
        return null;
    }
}

function generateSEOFallback(productName: string) {
    const baseKeywords = productName
        .toLowerCase()
        .split(' ')
        .filter((word) => word.length > 3);

    return {
        seo_title: `${productName} - Купить по лучшей цене`,
        seo_description: `${productName}. Описание товара, характеристики и отзывы. Доступно в нашем магазине.`,
        seo_keywords: [productName.toLowerCase(), ...baseKeywords, 'купить', 'цена'],
    };
}

function generateDescriptionsFallback(productName: string) {
    const shortDesc = `${productName} - качественный товар с отличными характеристиками и оптимальной ценой.`;
    const longDesc = `${productName}

Основные характеристики:
• Профессиональное качество
• Оптимальная цена
• Доступная доставка
• Гарантия на товар

Идеально подходит для использования в повседневной жизни. Сочетает в себе функциональность и надежность.`;

    return {
        description_short: shortDesc,
        description_long: longDesc,
    };
}

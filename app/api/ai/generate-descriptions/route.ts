import { NextRequest, NextResponse } from 'next/server';
import { AIGenerationResult } from '@/lib/types';

export async function POST(request: NextRequest) {
    try {
        const { productName, category } = await request.json();

        if (!productName) {
            return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
        }

        const shortDescription = `${productName} - качественный товар с отличными характеристиками и оптимальной ценой. Идеален для повседневного использования.`;

        const longDescription = `${productName}

Описание товара:
Многофункциональный и надежный товар, который сочетает в себе современный дизайн и практичность. Идеально подходит для профессионального использования и домашних нужд.

Основные характеристики:
• Высокое качество исполнения
• Надежная конструкция
• Удобство в использовании
• Экономичная цена
• Долгий срок службы

Преимущества:
✓ Прошел все необходимые тестирования
✓ Сертифицирован и безопасен
✓ Имеет гарантию
✓ Аккуратная упаковка
✓ Быстрая доставка

Применение:
Данный товар можно использовать в различных сферах благодаря его универсальности и надежности.

Рекомендации по использованию:
Перед первым использованием ознакомьтесь с инструкцией. Убедитесь, что изделие находится в хорошем состоянии.`;

        const result: Partial<AIGenerationResult> = {
            description_short: shortDescription,
            description_long: longDescription,
        };

        return NextResponse.json(result);
    } catch (error) {
        console.error('Description generation error:', error);
        return NextResponse.json({ error: 'Failed to generate descriptions' }, { status: 500 });
    }
}

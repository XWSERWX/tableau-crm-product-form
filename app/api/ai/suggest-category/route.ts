import { fetchCategories } from '@/lib/api';
import { NextRequest, NextResponse } from 'next/server';

const CATEGORY_RULES = [
    {
        label: 'электроника',
        keywords: ['электро', 'смартфон', 'телефон', 'компьютер', 'ноутбук'],
    },
    {
        label: 'одежда',
        keywords: ['рубашка', 'платье', 'футболка', 'штаны', 'обувь'],
    },
    {
        label: 'продукты',
        keywords: ['хлеб', 'молоко', 'продукт', 'напиток'],
    },
];

export async function POST(request: NextRequest) {
    try {
        const { productName } = await request.json();

        if (!productName) {
            return NextResponse.json({ error: 'Product name is required' }, { status: 400 });
        }

        const categories = (await fetchCategories()).result;
        const lower = productName.toLowerCase();

        const matchedRule = CATEGORY_RULES.find((rule) =>
            rule.keywords.some((kw) => lower.includes(kw)),
        );

        if (!matchedRule) {
            return NextResponse.json({ categoryId: null });
        }

        const matchedCategory = categories.find((c) =>
            c.name.toLowerCase().includes(matchedRule.label),
        );

        return NextResponse.json({
            categoryId: matchedCategory ? matchedCategory.id : null,
        });
    } catch (error) {
        console.error('Category suggestion error:', error);
        return NextResponse.json({ error: 'Failed to suggest category' }, { status: 500 });
    }
}

import { z } from 'zod';

export const productFormSchema = z.object({
    name: z
        .string()
        .min(2, { message: 'Название должно быть больше 2 символов' })
        .describe('Название товара, отображается в каталоге'),

    type: z.literal('product'),

    description_short: z
        .string()
        .min(10, { message: 'Краткое описание минимум 10 символов' })
        .describe('Краткое описание, показывается в списке товаров'),

    description_long: z
        .string()
        .min(20, { message: 'Полное описание минимум 20 символов' })
        .describe('Полное описание, отображается на странице товара'),

    code: z
        .string()
        .min(1, { message: 'Код товара обязателен' })
        .describe('Артикул или код товара'),

    unit: z
        .number('Выберите единицу измерения')
        .min(1, { message: 'Выберите единицу измерения' })
        .nullable()
        .describe('Единица измерения товара'),

    category: z
        .number('Выберите категорию')
        .min(1, { message: 'Выберите категорию' })
        .nullable()
        .describe('Категория товара'),

    seo_title: z
        .string()
        .min(10, { message: 'SEO заголовок минимум 10 символов' })
        .max(60, { message: 'SEO заголовок должен быть до 60 символов' })
        .describe('SEO title для страницы товара'),

    seo_description: z
        .string()
        .min(20, { message: 'SEO описание минимум 20 символов' })
        .max(160, { message: 'SEO описание должно быть до 160 символов' })
        .describe('SEO description для страницы товара'),

    seo_keywords: z
        .string()
        .min(1, { message: 'Добавьте ключевые слова' })
        .describe('SEO ключевые слова через запятую'),

    marketplace_price: z
        .number()
        .positive({ message: 'Цена должна быть больше 0' })
        .describe('Цена на маркетплейсе'),

    chatting_percent: z
        .number()
        .min(4, { message: 'Процент комиссии должен быть не меньше 4' })
        .max(100, { message: 'Процент комиссии должен быть не больше 100' })
        .describe('Процент комиссии'),

    global_category_id: z.number().nullable().optional().describe('Глобальная категория'),

    cashback_type: z
        .enum(['lcard_cashback', 'bonus_percent', 'bonus_fixed', 'none'])
        .optional()
        .describe('Тип кэшбэка'),

    address: z.string().optional().describe('Адрес'),

    latitude: z.number().nullable().optional().describe('Широта'),

    longitude: z.number().nullable().optional().describe('Долгота'),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

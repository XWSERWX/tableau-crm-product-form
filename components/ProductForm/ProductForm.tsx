'use client';
import { useEffect, useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';

import { Category, ProductFormData, Unit } from '@/lib/types';
import { createProduct } from '@/lib/api';
import { generateSEOFromProductName, generateDescriptions, suggestCategory } from '@/lib/ai';
import { productFormSchema } from '@/lib/validation/product.schema';
import { StepDescriptions, StepMainInfo, StepPricing, StepSEO } from './components';
import { StepLocation } from './components/StepLocation';
import { Card } from '../ui/card';
import { Loader2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

type FormValues = z.infer<typeof productFormSchema>;

type ProductFormProps = {
    units: Unit[];
    categories: Category[];
};

export function ProductForm({ units, categories }: ProductFormProps) {
    const [loading, setLoading] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm({
        resolver: zodResolver(productFormSchema),
        mode: 'onChange',
        reValidateMode: 'onChange',
        defaultValues: {
            type: 'product',
            name: '',
            description_short: '',
            description_long: '',
            code: '',
            unit: undefined,
            category: undefined,
            seo_title: '',
            seo_description: '',
            seo_keywords: '',
            cashback_type: 'lcard_cashback',
            marketplace_price: 0,
            chatting_percent: 4,
            global_category_id: undefined,
            address: 'улица Зайцева 8, Ново-Татарская слобода, Казань, TT, Россия, 420108',
            latitude: 55.7711953,
            longitude: 49.10211794999999,
        },
    });

    const [step, setStep] = useState(0);

    const stepFields: Record<number, (keyof ProductFormData)[]> = {
        0: ['name', 'type', 'code', 'category', 'unit'],
        1: ['description_short', 'description_long'],
        2: ['seo_title', 'seo_description', 'seo_keywords'],
        3: ['marketplace_price', 'chatting_percent', 'cashback_type'],
        4: ['address', 'latitude', 'longitude'],
    };

    const next = async () => {
        const fieldsToValidate = stepFields[step];
        const valid = await form.trigger(fieldsToValidate);
        if (valid) setStep(step + 1);
    };

    const prev = () => setStep(step - 1);

    const handleGenerateFromName = async () => {
        const productName = form.getValues('name');
        if (!productName) {
            setError('Введите название товара');
            return;
        }

        setGenerating(true);
        setError(null);

        try {
            const [seoData, descriptions, categoryId] = await Promise.all([
                generateSEOFromProductName(productName),
                generateDescriptions(productName),
                suggestCategory(productName),
            ]);

            if (seoData.seo_title) {
                form.setValue('seo_title', seoData.seo_title, {
                    shouldValidate: true,
                    shouldTouch: true,
                });
            }
            if (seoData.seo_description) {
                form.setValue('seo_description', seoData.seo_description, {
                    shouldValidate: true,
                    shouldTouch: true,
                });
            }
            if (seoData.seo_keywords) {
                form.setValue('seo_keywords', seoData.seo_keywords.join(', '), {
                    shouldValidate: true,
                    shouldTouch: true,
                });
            }

            if (descriptions.description_short) {
                form.setValue('description_short', descriptions.description_short, {
                    shouldValidate: true,
                    shouldTouch: true,
                });
            }
            if (descriptions.description_long) {
                form.setValue('description_long', descriptions.description_long, {
                    shouldValidate: true,
                    shouldTouch: true,
                });
            }

            if (categoryId) {
                form.setValue('category', categoryId, {
                    shouldValidate: true,
                    shouldTouch: true,
                });
            }
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setGenerating(false);
        }
    };

    const onSubmit: SubmitHandler<FormValues> = async (values) => {
        setLoading(true);
        setError(null);
        setSubmitted(false);

        const isValid = await form.trigger();
        if (!isValid) {
            setError('Проверьте правильность заполнения всех полей');
            setLoading(false);
            return;
        }

        try {
            const keywords = values.seo_keywords
                .split(',')
                .map((k) => k.trim())
                .filter((k) => k);

            const productData: ProductFormData = {
                ...values,
                seo_keywords: keywords,
            };

            const response = await createProduct(productData);

            if (response.success) {
                setSubmitted(true);
                form.reset();
                setTimeout(() => setSubmitted(false), 5000);
            } else {
                setError(response.error || 'Ошибка при создании товара');
            }
            setStep(0);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="max-w-3xl mx-auto my-30 p-6">
            <Form {...form}>
                <form
                    onSubmit={async (e) => {
                        e.preventDefault();

                        const isValid = await form.trigger(undefined, { shouldFocus: true });

                        if (!isValid) {
                            const errors = form.formState.errors;

                            for (const [stepIndex, fields] of Object.entries(stepFields)) {
                                if (fields.some((field) => errors[field])) {
                                    setStep(Number(stepIndex));
                                    break;
                                }
                            }

                            setError('Проверьте правильность заполнения всех полей');
                            return;
                        }

                        onSubmit(form.getValues());
                    }}
                >
                    <Tabs
                        value={String(step)}
                        onValueChange={(v) => setStep(Number(v))}
                        className="w-full"
                    >
                        <TabsList className="grid grid-cols-5 mb-6">
                            <TabsTrigger value="0">Основное</TabsTrigger>
                            <TabsTrigger value="1">Описание</TabsTrigger>
                            <TabsTrigger value="2">SEO</TabsTrigger>
                            <TabsTrigger value="3">Цена</TabsTrigger>
                            <TabsTrigger value="4">Локация</TabsTrigger>
                        </TabsList>

                        <TabsContent value="0">
                            <StepMainInfo
                                form={form}
                                generating={generating}
                                handleGenerateFromName={handleGenerateFromName}
                                units={units}
                                categories={categories}
                            />
                        </TabsContent>

                        <TabsContent value="1">
                            <StepDescriptions form={form} />
                        </TabsContent>

                        <TabsContent value="2">
                            <StepSEO form={form} />
                        </TabsContent>

                        <TabsContent value="3">
                            <StepPricing form={form} />
                        </TabsContent>

                        <TabsContent value="4">
                            <StepLocation form={form} />
                        </TabsContent>
                    </Tabs>

                    {error && (
                        <div className="mt-4 p-3 rounded bg-red-100 text-red-700 border border-red-300">
                            {error}
                        </div>
                    )}

                    {submitted && (
                        <div className="mt-4 p-3 rounded bg-green-100 text-green-700 border border-green-300">
                            Товар успешно создан!
                        </div>
                    )}

                    <div className="flex justify-between mt-6">
                        {step > 0 ? (
                            <Button type="button" variant="outline" onClick={prev}>
                                Назад
                            </Button>
                        ) : (
                            <div className="w-[100px]" />
                        )}

                        {step < 4 ? (
                            <Button
                                type="button"
                                onClick={(e) => {
                                    e.preventDefault();
                                    next();
                                }}
                            >
                                Далее
                            </Button>
                        ) : (
                            <Button type="submit" disabled={loading} tabIndex={-1}>
                                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {loading ? 'Сохраняю...' : 'Сохранить'}
                            </Button>
                        )}
                    </div>
                </form>
            </Form>
        </Card>
    );
}

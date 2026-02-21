import { UseFormReturn } from 'react-hook-form';

import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';

import { Input } from '@/components/ui/input';
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@/components/ui/select';
import { ProductFormValues } from '@/lib/validation/product.schema';

type StepPricingProps = {
    form: UseFormReturn<ProductFormValues>;
};

export function StepPricing({ form }: StepPricingProps) {
    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold">💰 Цена и маркетинг</h3>

            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="marketplace_price"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Цена *</FormLabel>
                            <FormControl>
                                <Input
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    value={String(field.value)}
                                    onChange={(e) => {
                                        const val = e.target.value;

                                        if (val === '') {
                                            field.onChange(0);
                                            return;
                                        }

                                        if (/^\d+$/.test(val)) {
                                            field.onChange(Number(val));
                                        }
                                    }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="chatting_percent"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Комиссия *</FormLabel>
                            <FormControl>
                                <Input
                                    inputMode="decimal"
                                    value={field.value === undefined ? '' : String(field.value)}
                                    onChange={(e) => {
                                        const val = e.target.value;

                                        if (val === '') {
                                            field.onChange(0);
                                            return;
                                        }

                                        if (/^\d+$/.test(val)) {
                                            field.onChange(Number(val));
                                        }
                                    }}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <FormField
                control={form.control}
                name="cashback_type"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Тип кэшбэка</FormLabel>
                        <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Выберите тип" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="lcard_cashback">По карте лояльности</SelectItem>
                                <SelectItem value="bonus_percent">Проценты</SelectItem>
                                <SelectItem value="bonus_fixed">Постоянный</SelectItem>
                                <SelectItem value="none">Отсутствует</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="global_category_id"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Глобальная категория</FormLabel>
                        <FormControl>
                            <Input
                                type="number"
                                value={field.value ?? ''}
                                onChange={(e) =>
                                    field.onChange(
                                        e.target.value === '' ? undefined : Number(e.target.value),
                                    )
                                }
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>
    );
}

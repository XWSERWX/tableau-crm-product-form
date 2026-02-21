import { Button } from '@/components/ui/button';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { FormCommandSelect } from '@/components/ui/form-command-select';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Category, Unit } from '@/lib/types';
import { ProductFormValues } from '@/lib/validation/product.schema';
import { Loader2, Sparkles } from 'lucide-react';
import { UseFormReturn } from 'react-hook-form';

type StepMainInfoProps = {
    form: UseFormReturn<ProductFormValues>;
    handleGenerateFromName: () => void;
    generating: boolean;
    units: Unit[];
    categories: Category[];
};

export function StepMainInfo({
    form,
    handleGenerateFromName,
    generating,
    units = [],
    categories = [],
}: StepMainInfoProps) {
    const name = form.watch('name');

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
                📦 Основная информация
            </h3>

            <Button
                type="button"
                variant="outline"
                onClick={handleGenerateFromName}
                disabled={!name || generating}
                className="w-full"
            >
                {generating ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Генерирую...
                    </>
                ) : (
                    <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Сгенерировать с помощью AI
                    </>
                )}
            </Button>

            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Название товара *</FormLabel>
                        <FormControl>
                            <Input placeholder="Введите название товара" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Артикул *</FormLabel>
                        <FormControl>
                            <Input placeholder="Введите артикул" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="unit"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Единица измерения *</FormLabel>
                            <FormControl>
                                <FormCommandSelect
                                    value={field.value}
                                    onChange={(val) =>
                                        field.onChange(Number(val), { shouldValidate: true })
                                    }
                                    options={units}
                                    placeholder="Выберите единицу"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Категория *</FormLabel>
                            <FormControl>
                                <FormCommandSelect
                                    value={field.value}
                                    onChange={(val) =>
                                        field.onChange(Number(val), { shouldValidate: true })
                                    }
                                    options={categories}
                                    placeholder="Выберите категорию"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}

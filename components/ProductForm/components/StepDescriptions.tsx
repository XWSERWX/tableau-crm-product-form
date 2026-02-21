import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { ProductFormValues } from '@/lib/validation/product.schema';
import { UseFormReturn } from 'react-hook-form';

type StepDescriptionsProps = {
    form: UseFormReturn<ProductFormValues>;
};

export function StepDescriptions({ form }: StepDescriptionsProps) {
    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold">📝 Описание</h3>

            <FormField
                control={form.control}
                name="description_short"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Краткое описание *</FormLabel>
                        <FormControl>
                            <Textarea className="min-h-24" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="description_long"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Полное описание *</FormLabel>
                        <FormControl>
                            <Textarea className="min-h-32" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>
    );
}

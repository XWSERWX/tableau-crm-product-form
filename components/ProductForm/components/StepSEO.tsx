import { UseFormReturn } from 'react-hook-form';

import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ProductFormValues } from '@/lib/validation/product.schema';

type StepSEOProps = {
    form: UseFormReturn<ProductFormValues>;
};

export function StepSEO({ form }: StepSEOProps) {
    return (
        <div className="space-y-6">
            <h3 className="text-xl font-semibold">🔍 SEO</h3>

            <FormField
                control={form.control}
                name="seo_title"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>SEO Title *</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="seo_description"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>SEO Description *</FormLabel>
                        <FormControl>
                            <Textarea {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="seo_keywords"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>SEO Keywords *</FormLabel>
                        <FormControl>
                            <Textarea {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>
    );
}

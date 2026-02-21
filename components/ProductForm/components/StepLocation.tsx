import { useEffect, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ProductFormValues } from '@/lib/validation/product.schema';
import { fetchAddressData } from '@/lib/dadata';

type StepLocationProps = {
    form: UseFormReturn<ProductFormValues>;
};

export function StepLocation({ form }: StepLocationProps) {
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleAddressChange = async (value: string) => {
        form.setValue('address', value);

        if (value.length < 3) {
            setSuggestions([]);
            return;
        }

        setLoading(true);

        const data = await fetchAddressData(value);
        setLoading(false);

        setSuggestions(data?.suggestions ?? []);
    };

    const handleSelect = (item: any) => {
        form.setValue('address', item.value);
        form.setValue('latitude', Number(item.data.geo_lat));
        form.setValue('longitude', Number(item.data.geo_lon));

        setSuggestions([]);
    };

    return (
        <div className="space-y-6 relative">
            <h3 className="text-xl font-semibold">📍 Локация</h3>

            <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                    <FormItem className="relative">
                        <FormLabel>Адрес</FormLabel>
                        <FormControl>
                            <Input
                                {...field}
                                placeholder="Введите адрес..."
                                onChange={(e) => handleAddressChange(e.target.value)}
                                onFocus={() => {
                                    setShowSuggestions(true);
                                }}
                                onBlur={() => {
                                    setTimeout(() => setShowSuggestions(false), 150);
                                }}
                            />
                        </FormControl>
                        <FormMessage />

                        {showSuggestions && suggestions.length > 0 && (
                            <div className="absolute left-0 right-0 z-50 bg-white border rounded shadow top-full mt-1">
                                <div className="max-h-[72px] overflow-y-auto">
                                    {suggestions.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                                            onMouseDown={(e) => {
                                                e.preventDefault();
                                                handleSelect(item);
                                            }}
                                        >
                                            {item.value}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {loading && (
                            <div className="absolute left-0 right-0 z-50 bg-white border rounded shadow top-full mt-1 px-3 py-2 text-sm text-gray-500">
                                Загружаю...
                            </div>
                        )}
                    </FormItem>
                )}
            />

            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="latitude"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Широта</FormLabel>
                            <FormControl>
                                <Input
                                    type="number"
                                    value={field.value ?? ''}
                                    readOnly
                                    className="bg-muted cursor-not-allowed"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="longitude"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Долгота</FormLabel>
                            <FormControl>
                                <Input
                                    type="number"
                                    value={field.value ?? ''}
                                    readOnly
                                    className="bg-muted cursor-not-allowed"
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

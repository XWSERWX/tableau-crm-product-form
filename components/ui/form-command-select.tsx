'use client';

import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import {
    Command,
    CommandInput,
    CommandList,
    CommandItem,
    CommandEmpty,
} from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

type Option = {
    id: number | string;
    name: string;
};

type Props = {
    value: number | null;
    onChange: (value: number | string) => void;
    options: Option[];
    placeholder?: string;
};

export function FormCommandSelect({ value, onChange, options, placeholder = 'Выберите' }: Props) {
    const [open, setOpen] = useState(false);

    const selected = options.find((o) => String(o.id) === String(value));

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" className="w-full justify-between">
                    {selected ? selected.name : placeholder}
                    <ChevronsUpDown className="opacity-50 h-4 w-4" />
                </Button>
            </PopoverTrigger>

            <PopoverContent className="p-0 w-[300px]">
                <Command>
                    <CommandInput placeholder="Поиск..." />
                    <CommandList>
                        <CommandEmpty>Ничего не найдено</CommandEmpty>

                        {options.map((o) => (
                            <CommandItem
                                key={o.id}
                                value={String(o.id)}
                                onSelect={() => {
                                    onChange(o.id);
                                    setOpen(false);
                                }}
                            >
                                <Check
                                    className={cn(
                                        'mr-2 h-4 w-4',
                                        String(o.id) === String(value)
                                            ? 'opacity-100'
                                            : 'opacity-0',
                                    )}
                                />
                                {o.name}
                            </CommandItem>
                        ))}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}

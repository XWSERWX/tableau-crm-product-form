import { ProductForm } from '@/components/ProductForm';
import { fetchCategories, fetchUnits } from '@/lib/api';

export default async function Home() {
    const [units, categories] = await Promise.all([
        (await fetchUnits()).result,
        (await fetchCategories()).result,
    ]);

    return (
        <div>
            <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-center mt-10">
                Создание товара
            </h1>
            <ProductForm units={units} categories={categories} />
        </div>
    );
}

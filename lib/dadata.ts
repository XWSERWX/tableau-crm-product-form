export async function fetchAddressData(query: string) {
    const token = process.env.NEXT_PUBLIC_DADATA_KEY;

    const response = await fetch(
        'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Token ${token}`,
            },
            body: JSON.stringify({ query }),
        },
    );

    const data = await response.json();
    return data ?? null;
}

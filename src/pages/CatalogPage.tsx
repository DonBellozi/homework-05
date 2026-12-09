
import { useState } from 'react'
import type { Product } from '../types'
import ProductList from '../components/ProductList'
import SearchForm from '../components/SearchForm'

interface CatalogPageProps {
    products: Product[]
    favoriteIds: number[]
    onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
                                        products,
                                        favoriteIds,
                                        onToggleFavorite
                                    }: CatalogPageProps) {
    const [searchQuery, setSearchQuery] = useState('')

    const filteredProducts = searchQuery
        ? products.filter(product =>
            product.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : products

    return (
        <section>
            <h1 className="mb-4 text-2xl font-bold">
                Каталог товаров
            </h1>

            <SearchForm onSearch={setSearchQuery} />

            {filteredProducts.length === 0 ? (
                <p className="rounded-lg border border-gray-300 bg-white p-4">
                    Ничего не найдено
                </p>
            ) : (
                <ProductList
                    products={filteredProducts}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={onToggleFavorite}
                />
            )}
        </section>
    )
}

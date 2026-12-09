
import type { Product } from '../types'
import ProductList from '../components/ProductList'

interface FavoritesPageProps {
    products: Product[]
    favoriteIds: number[]
    onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
                                          products,
                                          favoriteIds,
                                          onToggleFavorite
                                      }: FavoritesPageProps) {
    return (
        <section>
            <h1 className="mb-4 text-2xl font-bold">
                Избранное
            </h1>

            {products.length === 0 ? (
                <p>В избранном пока ничего нет</p>
            ) : (
                <ProductList
                    products={products}
                    favoriteIds={favoriteIds}
                    onToggleFavorite={onToggleFavorite}
                />
            )}
        </section>
    )
}

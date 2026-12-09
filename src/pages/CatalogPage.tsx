
import type { Product } from '../types'
import ProductList from '../components/ProductList'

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
    return (
        <section>
            <h1 className="mb-4 text-2xl font-bold">
                Каталог товаров
            </h1>

            <p className="mb-4">
                Загружено товаров: {products.length}
            </p>

            <ProductList
                products={products}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
            />
        </section>
    )
}

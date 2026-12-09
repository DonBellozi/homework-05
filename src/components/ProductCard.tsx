
import type { Product } from '../types'
import { Link } from 'react-router-dom'

interface ProductCardProps {
    product: Product
    isFavorite: boolean
    onToggleFavorite: (id: number) => void
}

export default function ProductCard({
                                        product,
                                        isFavorite,
                                        onToggleFavorite
                                    }: ProductCardProps) {
    return (
        <article className="rounded-lg border border-gray-300 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
                {product.title}
            </h2>

            <p className="mt-2 text-sm text-gray-600">
                Категория: {product.category}
            </p>

            <h2 className="text-lg font-semibold text-gray-900">
                <Link
                    to={`/products/${product.id}`}
                    className="text-blue-700 underline"
                >
                    {product.title}
                </Link>
            </h2>

            <button
                type="button"
                onClick={() => onToggleFavorite(product.id)}
                className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-white"
            >
                {isFavorite
                    ? 'Удалить из избранного'
                    : 'Добавить в избранное'}
            </button>
        </article>
    )
}


import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'

interface ProductPageProps {
    products: Product[]
}

export default function ProductPage({ products }: ProductPageProps) {
    const { id } = useParams()
    const product = products.find(item => item.id === Number(id))

    if (!product) {
        return (
            <section className="rounded-lg border border-gray-300 bg-white p-6">
                <h1 className="text-2xl font-bold">Товар не найден</h1>
                <Link to="/" className="mt-4 inline-block text-blue-700 underline">
                    Вернуться в каталог
                </Link>
            </section>
        )
    }

    return (
        <section className="rounded-lg border border-gray-300 bg-white p-6">
            <h1 className="text-2xl font-bold text-gray-900">
                {product.title}
            </h1>

            <p className="mt-4 text-gray-600">
                Категория: {product.category}
            </p>

            <p className="mt-2 text-lg font-semibold text-gray-900">
                Цена: {product.price}
            </p>

            <Link to="/" className="mt-6 inline-block text-blue-700 underline">
                Вернуться в каталог
            </Link>
        </section>
    )
}

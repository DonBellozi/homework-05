import { useEffect, useState } from 'react'
import type { Product, ProductsResponse } from './types'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import NotFoundPage from './pages/NotFoundPage'
import FavoritesPage from './pages/FavoritesPage'

export default function App() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    const [favoriteIds, setFavoriteIds] = useState<number[]>([])

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await fetch('https://dummyjson.com/products?limit=30')

                if (!response.ok) {
                    throw new Error('HTTP error')
                }

                const data: ProductsResponse = await response.json()
                setProducts(data.products)
            } catch {
                setError(true)
            } finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    function toggleFavorite(id: number) {
        setFavoriteIds(previous =>
            previous.includes(id)
                ? previous.filter(favoriteId => favoriteId !== id)
                : [...previous, id]
        )
    }

    const favoriteProducts = products.filter(product =>
        favoriteIds.includes(product.id)
    )

    if (loading) {
        return (
            <main className="mx-auto max-w-4xl p-6">
                <p>Загрузка товаров…</p>
            </main>
        )
    }

    if (error) {
        return (
            <main className="mx-auto max-w-4xl p-6">
                <p>Не удалось загрузить товары</p>
            </main>
        )
    }

    return (
        <main className="mx-auto max-w-5xl p-6">
            <Navigation favoritesCount={favoriteIds.length} />

            <Routes>
                <Route
                    path="/"
                    element={
                        <CatalogPage
                            products={products}
                            favoriteIds={favoriteIds}
                            onToggleFavorite={toggleFavorite}
                        />
                    }
                />

                <Route
                    path="/favorites"
                    element={
                        <FavoritesPage
                            products={favoriteProducts}
                            favoriteIds={favoriteIds}
                            onToggleFavorite={toggleFavorite}
                        />
                    }
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />
            </Routes>
        </main>
    )
}
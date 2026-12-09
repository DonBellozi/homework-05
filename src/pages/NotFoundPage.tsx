import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <section className="rounded-lg border border-gray-300 bg-white p-6">
            <h1 className="text-2xl font-bold">
                Маршрут не найден
            </h1>

            <Link to="/" className="mt-4 inline-block text-blue-700 underline">
                Вернуться в каталог
            </Link>
        </section>
    )
}
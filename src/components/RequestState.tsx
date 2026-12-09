
interface RequestStateProps {
    loading: boolean
    error: boolean
}

export default function RequestState({ loading, error }: RequestStateProps) {
    if (loading) {
        return (
            <p className="rounded-lg border border-gray-300 bg-white p-4 text-gray-900">
                Загрузка товаров…
            </p>
        )
    }

    if (error) {
        return (
            <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
                Не удалось загрузить товары
            </p>
        )
    }

    return null
}
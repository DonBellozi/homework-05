import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
    onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
    const [query, setQuery] = useState('')
    const [error, setError] = useState('')

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const trimmedQuery = query.trim()

        if (trimmedQuery.length === 0) {
            setError('Введите название товара')
            return
        }

        if (trimmedQuery.length < 2) {
            setError('Введите минимум 2 символа')
            return
        }

        setError('')
        onSearch(trimmedQuery)
    }

    return (
        <form onSubmit={handleSubmit} className="mb-6 rounded-lg border border-gray-300 bg-white p-4">
            <label htmlFor="search" className="block font-medium text-gray-900">
                Поиск по названию
            </label>

            <input
                id="search"
                type="text"
                value={query}
                onChange={event => setQuery(event.target.value)}
                className="mt-2 w-full min-w-0 rounded-lg border border-gray-400 p-2 text-gray-900"
            />

            {error && (
                <p className="mt-2 text-red-700">{error}</p>
            )}

            <button
                type="submit"
                className="mt-3 rounded-lg bg-blue-700 px-4 py-2 text-white"
            >
                Найти
            </button>
        </form>
    )
}

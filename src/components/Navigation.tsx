import { Link } from 'react-router-dom'

interface NavigationProps {
    favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
    return (
        <nav className="mb-6 rounded-lg bg-gray-800 p-4 text-white">
            <Link to="/" className="mr-6 font-semibold">
                Каталог
            </Link>

            <Link to="/favorites" className="font-semibold">
                Избранное ({favoritesCount})
            </Link>
        </nav>
    )
}

import { Link } from 'react-router-dom'

interface NavigationProps {
    favoritesCount: number
    onCatalogClick: () => void
}

export default function Navigation({
                                       favoritesCount,
                                       onCatalogClick
                                   }: NavigationProps) {
    return (
        <nav className="mb-6 rounded-lg bg-gray-800 p-4 text-white">
            <Link
                to="/"
                onClick={onCatalogClick}
                className="mr-6 font-semibold"
            >
                Каталог
            </Link>

            <Link to="/favorites" className="font-semibold">
                Избранное ({favoritesCount})
            </Link>
        </nav>
    )
}

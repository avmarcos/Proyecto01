import { Link } from 'react-router-dom'

function CharacterCard({ character, addFavorite, isFavorite }) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-white font-bold text-lg mb-1">{character.name}</h2>
        <p className="text-gray-400 text-sm mb-1">
          Estado: <span className={character.status === 'Alive' ? 'text-green-400' : 'text-red-400'}>{character.status}</span>
        </p>
        <p className="text-gray-400 text-sm mb-4">Especie: {character.species}</p>
        <div className="flex justify-between items-center">
          <Link
            to={`/characters/${character.id}`}
            className="text-sm text-blue-400 hover:underline"
          >
            Ver detalle
          </Link>
          <button
            onClick={() => addFavorite(character)}
            disabled={isFavorite}
            aria-label={isFavorite ? 'Ya en favoritos' : 'Agregar a favoritos'}
            className={`text-sm px-3 py-1 rounded ${isFavorite ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'}`}
          >
            {isFavorite ? '★ Guardado' : '☆ Favorito'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CharacterCard
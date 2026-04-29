import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import Modal from '../components/Modal'

function Favorites({ favorites, removeFavorite }) {
  const handleRemove = (character) => {
    removeFavorite(character.id)
    toast.info(`${character.name} eliminado de favoritos`)
  }

  const translateStatus = (status) => {
    if (status === 'Alive') return 'Vivo'
    if (status === 'Dead') return 'Muerto'
    return 'Desconocido'
  }

  return (
    <main className="bg-gray-900 min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold text-white mb-1 text-center">Mis Favoritos</h1>
      {favorites.length > 0 && (
        <p className="text-gray-400 mb-8 text-center">{favorites.length} items guardados</p>
      )}

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24" aria-label="Sin favoritos">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <p className="text-white text-xl font-bold mb-2">No tienes favoritos guardados</p>
          <Link to="/characters" className="text-green-400 hover:underline font-medium">
            Explorar y agregar algunos
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {favorites.map((character) => (
            <div key={character.id} className="bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-4">
                <h2 className="text-white font-bold text-lg mb-1">{character.name}</h2>
                <p className="text-gray-400 text-sm">Estado: {translateStatus(character.status)}</p>
                <p className="text-gray-400 text-sm mb-3">Especie: {character.species}</p>
                <div className="flex justify-between items-center">
                  <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full truncate max-w-[100px] block">{character.origin.name}</span>
                  <div className="flex items-center gap-2">
                    <Link to={`/characters/${character.id}`} className="text-sm text-green-400 hover:underline">Ver más</Link>
                    <Modal
                      message={`¿Estás seguro de que quieres quitar a ${character.name} de tus favoritos?`}
                      onConfirm={() => handleRemove(character)}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Favorites
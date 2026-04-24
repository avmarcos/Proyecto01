import { toast } from 'sonner'
import { Link } from 'react-router-dom'
import Modal from '../components/Modal'

function Favorites({ favorites, removeFavorite }) {
  const handleRemove = (character) => {
    removeFavorite(character.id)
    toast.info(`${character.name} eliminado de favoritos`)
  }

  return (
    <main className="bg-gray-900 min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold text-white text-center mb-8">Mis Favoritos</h1>
      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">💔</p>
          <p className="text-white text-xl font-bold mb-2">No tienes favoritos aún</p>
          <p className="text-gray-400 mb-6">Explora los personajes y guarda tus favoritos aquí 👀</p>
          <Link to="/characters" className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-full">
            Explorar personajes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {favorites.map((character) => (
            <div key={character.id} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-white font-bold text-lg mb-1">{character.name}</h2>
                <p className="text-gray-400 text-sm mb-4">{character.species}</p>
                <div className="flex justify-between items-center">
                  <Link
                    to={`/characters/${character.id}`}
                    className="text-sm text-blue-400 hover:underline"
                  >
                    Ver detalle
                  </Link>
                  <Modal
                    message={`¿Quitar a ${character.name} de favoritos?`}
                    onConfirm={() => handleRemove(character)}
                  />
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
import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Loader from '../components/Loader'
import { toast } from 'sonner'

function CharacterDetail({ addFavorite, favorites }) {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Personaje no encontrado')
        return res.json()
      })
      .then((data) => {
        setCharacter(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
        toast.error('Error al cargar el personaje')
      })
  }, [id])

  if (loading) return <Loader />
  if (error) return <p className="text-red-400 text-center py-20">{error}</p>

  const isFavorite = favorites.some((f) => f.id === character.id)

  const handleFavorite = () => {
    addFavorite(character)
    toast.success(`${character.name} agregado a favoritos!`)
  }

  return (
    <main className="bg-gray-900 min-h-screen px-6 py-10 flex flex-col items-center">
      <img
        src={character.image}
        alt={character.name}
        className="w-48 h-48 rounded-full border-4 border-green-400 mb-6"
      />
      <h1 className="text-4xl font-bold text-white mb-2">{character.name}</h1>
      <p className="text-gray-400 mb-1">Estado: <span className={character.status === 'Alive' ? 'text-green-400' : 'text-red-400'}>{character.status}</span></p>
      <p className="text-gray-400 mb-1">Especie: {character.species}</p>
      <p className="text-gray-400 mb-1">Género: {character.gender}</p>
      <p className="text-gray-400 mb-6">Origen: {character.origin.name}</p>
      <button
        onClick={handleFavorite}
        disabled={isFavorite}
        aria-label={isFavorite ? 'Ya en favoritos' : 'Agregar a favoritos'}
        className={`px-6 py-2 rounded-full font-bold mb-6 ${isFavorite ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'}`}
      >
        {isFavorite ? '★ Ya en favoritos' : '☆ Agregar a favoritos'}
      </button>
      <Link to="/characters" className="text-blue-400 hover:underline">
        ← Volver a personajes
      </Link>
    </main>
  )
}

export default CharacterDetail
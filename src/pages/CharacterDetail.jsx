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

  const translateStatus = (status) => {
    if (status === 'Alive') return 'Vivo'
    if (status === 'Dead') return 'Muerto'
    return 'Desconocido'
  }

  const translateGender = (gender) => {
    if (gender === 'Male') return 'Masculino'
    if (gender === 'Female') return 'Femenino'
    return 'Desconocido'
  }

  return (
    <main className="bg-gray-900 min-h-screen px-6 py-10">
      <Link to="/characters" className="text-blue-400 hover:underline mb-8 inline-block">
        ← Volver a personajes
      </Link>

      <div className="max-w-3xl mx-auto bg-gray-800 rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
        <img
          src={character.image}
          alt={character.name}
          className="w-full md:w-72 object-cover"
        />
        <div className="p-8 flex flex-col justify-center gap-3">
          <h1 className="text-4xl font-black text-white mb-2">{character.name}</h1>
          <p className="text-gray-300">Estado: <span className={character.status === 'Alive' ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>{translateStatus(character.status)}</span></p>
          <p className="text-gray-300">Especie: <span className="text-white font-medium">{character.species}</span></p>
          <p className="text-gray-300">Género: <span className="text-white font-medium">{translateGender(character.gender)}</span></p>
          <p className="text-gray-300">Origen: <span className="text-white font-medium">{character.origin.name}</span></p>
          <p className="text-gray-300">Ubicación: <span className="text-white font-medium">{character.location.name}</span></p>
          <p className="text-gray-300">Episodios: <span className="text-white font-medium">{character.episode.length}</span></p>

          <button
            onClick={handleFavorite}
            disabled={isFavorite}
            aria-label={isFavorite ? 'Ya en favoritos' : 'Agregar a favoritos'}
            className={`mt-4 px-6 py-3 rounded-full font-bold text-lg transition-all ${isFavorite ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-400 text-black hover:scale-105'}`}
          >
            {isFavorite ? '★ Ya en favoritos' : '★ Agregar a favoritos'}
          </button>
        </div>
      </div>
    </main>
  )
}

export default CharacterDetail
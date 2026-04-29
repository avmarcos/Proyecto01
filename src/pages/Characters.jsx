import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import CharacterCard from '../components/CharacterCard'
import SearchBar from '../components/SearchBar'
import Loader from '../components/Loader'

function Characters({ addFavorite, favorites }) {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar personajes')
        return res.json()
      })
      .then((data) => {
        setCharacters(data.results)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
        toast.error('No se pudo cargar los personajes. Intenta de nuevo.')
      })
  }, [])

  const filtered = characters
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => filter === 'All' || c.status.toLowerCase() === filter.toLowerCase())

  if (loading) return <Loader />
  if (error) return <p className="text-red-400 text-center py-20">{error}</p>

  return (
    <main className="bg-gray-900 min-h-screen px-6 py-10">
      <h1 className="text-3xl font-bold text-white text-center mb-6">Personajes</h1>
      <SearchBar value={search} onChange={setSearch} />

      <div className="flex justify-center gap-3 mb-8" role="group" aria-label="Filtrar por estado">
        {['All', 'Alive', 'Dead', 'Unknown'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            aria-label={`Filtrar por ${status}`}
            className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === status
                ? 'bg-green-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">📭</p>
          <p className="text-white text-xl font-bold mb-2">No encontramos personajes</p>
          <p className="text-gray-400">Intenta cambiar el nombre o el filtro de estado 👀</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {filtered.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              addFavorite={addFavorite}
              isFavorite={favorites.some((f) => f.id === character.id)}
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default Characters
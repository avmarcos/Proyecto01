import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold text-green-400 mb-4">Rick & Morty App</h1>
      <p className="text-gray-300 text-lg max-w-xl mb-8">
        Explora todos los personajes del universo de Rick and Morty. 
        Guarda tus favoritos y descubre sus detalles.
      </p>
      <Link
        to="/characters"
        className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-full text-lg transition-colors"
      >
        Explorar personajes
      </Link>
    </main>
  )
}

export default Home
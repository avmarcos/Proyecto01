import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="h-[calc(100vh-64px)] bg-gray-900 flex flex-col items-center justify-center text-center px-6">
      
      <p className="text-green-400 text-sm font-medium mb-4 tracking-widest uppercase">Bienvenido</p>

      <h1 className="text-6xl font-black text-white mb-4">
        Rick & <span className="text-green-400">Morty</span>
      </h1>

      <p className="text-gray-400 text-lg max-w-sm mb-8">
        Explora los personajes del multiverso y guarda tus favoritos.
      </p>

      <Link
        to="/characters"
        className="bg-green-500 hover:bg-green-400 text-black font-bold px-10 py-3 rounded-full text-lg transition-all hover:scale-105"
      >
        Explorar →
      </Link>

    </main>
  )
}

export default Home
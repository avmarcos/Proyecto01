import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="bg-gray-900 h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-8xl font-bold text-green-400 mb-4">404</h1>
      <p className="text-white text-2xl mb-2">Página no encontrada</p>
      <p className="text-gray-400 mb-8">Parece que te perdiste en el multiverso 🌀</p>
      <Link
        to="/"
        className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-3 rounded-full transition-colors"
      >
        Volver al inicio
      </Link>
    </main>
  )
}

export default NotFound
import { NavLink } from 'react-router-dom'
import Logo from './Logo'

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <Logo />
      <ul className="flex gap-6 text-sm font-medium">
        <li><NavLink to="/" className={({ isActive }) => isActive ? 'text-green-400' : 'hover:text-green-400'}>Inicio</NavLink></li>
        <li><NavLink to="/characters" className={({ isActive }) => isActive ? 'text-green-400' : 'hover:text-green-400'}>Personajes</NavLink></li>
        <li><NavLink to="/favorites" className={({ isActive }) => isActive ? 'text-green-400' : 'hover:text-green-400'}>Favoritos</NavLink></li>
        <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'text-green-400' : 'hover:text-green-400'}>Contacto</NavLink></li>
      </ul>
    </nav>
  )
}

export default Navbar
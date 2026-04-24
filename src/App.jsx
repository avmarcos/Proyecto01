import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Toast from './components/Toast'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Characters from './pages/Characters'
import CharacterDetail from './pages/CharacterDetail'
import Favorites from './pages/Favorites'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function App() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (character) => {
    setFavorites((prev) =>
      prev.find((c) => c.id === character.id) ? prev : [...prev, character]
    )
  }

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <BrowserRouter>
      <Toast />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/characters" element={<Characters addFavorite={addFavorite} favorites={favorites} />} />
        <Route path="/characters/:id" element={<CharacterDetail addFavorite={addFavorite} favorites={favorites} />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} removeFavorite={removeFavorite} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
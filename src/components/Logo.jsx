function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 100 100" aria-label="Logo Rick and Morty App">
        <circle cx="50" cy="50" r="48" fill="#00b5cc" />
        <circle cx="35" cy="42" r="10" fill="white" />
        <circle cx="65" cy="42" r="10" fill="white" />
        <circle cx="35" cy="44" r="5" fill="#1a1a2e" />
        <circle cx="65" cy="44" r="5" fill="#1a1a2e" />
        <path d="M35 65 Q50 78 65 65" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
      <span className="text-green-400 font-bold text-lg">R&M App</span>
    </div>
  )
}

export default Logo
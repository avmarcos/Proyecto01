function SearchBar({ value, onChange }) {
  return (
    <div className="flex justify-center mb-6">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar personaje..."
        aria-label="Buscar personaje"
        className="w-full max-w-md px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-green-400"
      />
    </div>
  )
}

export default SearchBar
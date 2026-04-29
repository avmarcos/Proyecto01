import { useRef } from 'react'

function Modal({ onConfirm, message }) {
  const dialogRef = useRef(null)

  const openModal = () => dialogRef.current.showModal()
  const closeModal = () => dialogRef.current.close()

  const handleConfirm = () => {
    onConfirm()
    closeModal()
  }

  return (
    <>
      <button
        onClick={openModal}
        className="text-red-400 hover:text-red-300 text-sm font-medium"
        aria-label="Quitar de favoritos"
      >
        Quitar
      </button>

      <dialog
        ref={dialogRef}
        className="rounded-2xl p-6 bg-white text-gray-800 w-80 shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex flex-col items-center text-center gap-3">
          <div className="text-4xl">⚠️</div>
          <h2 className="text-lg font-bold">Quitar de favoritos?</h2>
          <p className="text-gray-500 text-sm">{message}</p>

          {/* Dark pattern: cancel is styled as secondary, confirm is red and prominent */}
          <div className="flex gap-3 mt-2 w-full">
            <button
              onClick={closeModal}
              className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg hover:bg-gray-100"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-bold"
            >
              Quitar
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default Modal
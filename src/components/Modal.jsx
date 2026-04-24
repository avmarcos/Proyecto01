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
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm"
        aria-label="Abrir confirmación"
      >
        Quitar de favoritos
      </button>

      <dialog
        ref={dialogRef}
        className="rounded-xl p-6 bg-gray-800 text-white w-80 backdrop:bg-black/50"
      >
        <p className="text-center text-3xl mb-2">🚨</p>
        <p className="text-center mb-2 text-lg font-bold">¿Estás seguro?</p>
        <p className="text-center text-gray-400 text-sm mb-6">{message || '¿Estás seguro?'}</p>

        <div className="flex flex-col gap-3">
          {/* Dark pattern: cancel is styled as the primary action to discourage deletion */}
          <button
            onClick={handleConfirm}
            className="w-full bg-gray-600 hover:bg-gray-700 text-gray-300 py-2 rounded-lg text-sm"
          >
            Sí, quitar
          </button>
          <button
            onClick={closeModal}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-bold"
          >
            Cancelar
          </button>
        </div>
      </dialog>
    </>
  )
}

export default Modal
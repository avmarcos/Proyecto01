import { useState, useRef } from 'react'
import { toast } from 'sonner'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const dialogRef = useRef(null)

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!form.email.trim()) newErrors.email = 'El email es obligatorio'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email inválido'
    if (!form.message.trim()) newErrors.message = 'El mensaje es obligatorio'
    return newErrors
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = () => {
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      toast.error('Por favor completa el formulario correctamente')
      return
    }
    dialogRef.current.showModal()
  }

  const handleConfirm = () => {
    dialogRef.current.close()
    toast.success('¡Mensaje enviado correctamente!')
    setForm({ name: '', email: '', message: '' })
    setErrors({})
  }

  const isDisabled = !form.name || !form.email || !form.message || !/\S+@\S+\.\S+/.test(form.email)

  return (
    <main className="bg-gray-900 min-h-screen px-6 py-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-white mb-8">Contacto</h1>
      <div className="w-full max-w-md bg-gray-800 rounded-xl p-6 flex flex-col gap-4">

        <div>
          <label htmlFor="name" className="text-gray-300 text-sm mb-1 block">Nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-label="Nombre"
            className={`w-full px-4 py-2 rounded bg-gray-700 text-white border focus:outline-none focus:border-green-400 ${errors.name ? 'border-red-500' : 'border-gray-600'}`}
          />
          {errors.name && <p className="text-red-400 text-xs mt-1" role="alert">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="text-gray-300 text-sm mb-1 block">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-label="Email"
            className={`w-full px-4 py-2 rounded bg-gray-700 text-white border focus:outline-none focus:border-green-400 ${errors.email ? 'border-red-500' : 'border-gray-600'}`}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1" role="alert">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="message" className="text-gray-300 text-sm mb-1 block">Mensaje</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            aria-invalid={!!errors.message}
            aria-label="Mensaje"
            className={`w-full px-4 py-2 rounded bg-gray-700 text-white border focus:outline-none focus:border-green-400 ${errors.message ? 'border-red-500' : 'border-gray-600'}`}
          />
          {errors.message && <p className="text-red-400 text-xs mt-1" role="alert">{errors.message}</p>}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isDisabled}
          aria-disabled={isDisabled}
          aria-label="Enviar mensaje de contacto"
          className={`py-2 rounded font-bold transition-colors ${isDisabled ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'}`}
        >
          Enviar mensaje
        </button>
      </div>

      <dialog ref={dialogRef} className="rounded-xl p-6 bg-gray-800 text-white w-80 backdrop:bg-black/50">
        <p className="text-center mb-6">¿Confirmas que quieres enviar el mensaje?</p>
        <div className="flex gap-4">
          <button
            onClick={() => dialogRef.current.close()}
            className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 bg-green-500 hover:bg-green-600 py-2 rounded font-bold"
          >
            Confirmar
          </button>
        </div>
      </dialog>
    </main>
  )
}

export default Contact
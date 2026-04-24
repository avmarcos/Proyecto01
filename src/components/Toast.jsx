import { Toaster } from 'sonner'

function Toast() {
  return (
    <Toaster
      position="top-right"
      richColors
      duration={3000}
    />
  )
}

export default Toast
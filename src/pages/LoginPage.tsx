import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { ArrowLeft, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react'

const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const { user, business, signIn, signUp, resetPassword } = useStore()

  const [step, setStep] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showReset, setShowReset] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (user?.id) {
      navigate('/profile', { replace: true })
    }
  }, [user?.id, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Ingresa tu correo electrónico y contraseña.')
      return
    }

    setIsSubmitting(true)
    try {
      if (step === 'login') {
        await signIn(email.trim(), password)
        navigate('/profile')
      } else {
        await signUp(email.trim(), password, name.trim(), phone.trim())
        setSuccessMsg('Cuenta creada. Si se requiere verificación, revisa tu correo electrónico.')
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'No se pudo completar la acción. Verifica tus datos.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = async () => {
    setErrorMsg('')
    setSuccessMsg('')
    if (!email.trim()) {
      setErrorMsg('Ingresa tu correo electrónico para restablecer la contraseña.')
      return
    }
    setIsSubmitting(true)
    try {
      await resetPassword(email.trim())
      setSuccessMsg('Enviamos un enlace de recuperación a tu correo electrónico.')
      setShowReset(false)
    } catch (err: any) {
      setErrorMsg(err?.message || 'No se pudo enviar el enlace de recuperación.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 sm:py-16 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-sm border border-[#D5DED2] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-[#E4EBE2] bg-[#ECF1EA] flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#46534B] hover:text-[#1F4D3A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la tienda</span>
          </Link>
          <img
            src={business?.logo_url || '/logo-domingazo.jpg'}
            alt="Carnicería El Domingazo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full border-2 border-[#1F4D3A] object-cover bg-white"
          />
        </div>

        {/* Main Content */}
        <div className="p-6 sm:p-8">
          <h1 className="text-xl font-bold text-[#161B18] mb-1">
            {step === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
          </h1>
          <p className="text-xs text-[#526058] mb-6">
            Accede a tu perfil y consulta el historial de pedidos guardados en este dispositivo.
          </p>

          {/* Auth Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#ECF1EA] rounded-xl mb-6">
            <button
              type="button"
              onClick={() => {
                setStep('login')
                setErrorMsg('')
                setSuccessMsg('')
              }}
              className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                step === 'login'
                  ? 'bg-white text-[#1F4D3A] shadow-2xs'
                  : 'text-[#526058] hover:text-[#161B18]'
              }`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => {
                setStep('register')
                setErrorMsg('')
                setSuccessMsg('')
              }}
              className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                step === 'register'
                  ? 'bg-white text-[#1F4D3A] shadow-2xs'
                  : 'text-[#526058] hover:text-[#161B18]'
              }`}
            >
              Crear cuenta
            </button>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-[#ECF1EA] border border-[#C2D4C0] text-[#1F4D3A] text-xs font-medium flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#2A332D] block mb-1.5">
                Correo electrónico
              </label>
              <input
                type="email"
                required
                placeholder="tu.correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F6F8F5] border border-[#C2CEC0] rounded-xl text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#2A332D] block mb-1.5">
                Contraseña
              </label>
              <input
                type="password"
                required
                placeholder="Tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F6F8F5] border border-[#C2CEC0] rounded-xl text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
              />
            </div>

            {step === 'register' && (
              <>
                <div>
                  <label className="text-xs font-semibold text-[#2A332D] block mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Pérez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F6F8F5] border border-[#C2CEC0] rounded-xl text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#2A332D] block mb-1.5">
                    Teléfono (opcional)
                  </label>
                  <input
                    type="tel"
                    placeholder="Ej. 8888-9999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F6F8F5] border border-[#C2CEC0] rounded-xl text-sm text-[#161B18] focus:outline-none focus:ring-2 focus:ring-[#1F4D3A]/20 focus:border-[#1F4D3A]"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-[#1F4D3A] hover:bg-[#173B2C] text-white font-bold py-3 px-6 rounded-xl text-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Procesando...</span>
                </>
              ) : step === 'login' ? (
                <span>Iniciar sesión</span>
              ) : (
                <span>Crear cuenta</span>
              )}
            </button>
          </form>

          {step === 'login' && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowReset(!showReset)}
                className="text-xs text-[#526058] hover:text-[#1F4D3A] underline underline-offset-2 font-medium cursor-pointer"
              >
                ¿Olvidaste tu contraseña?
              </button>

              {showReset && (
                <div className="mt-3 p-4 bg-[#ECF1EA] rounded-xl border border-[#D5DED2] space-y-3">
                  <p className="text-xs text-[#46534B]">
                    Enviaremos un enlace de recuperación al correo que ingresaste arriba.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isSubmitting}
                    className="w-full py-2 bg-[#4E7A5B] hover:bg-[#3F664B] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer disabled:opacity-60"
                  >
                    Enviar enlace de recuperación
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer note */}
        <div className="px-6 py-4 border-t border-[#E4EBE2] bg-[#F6F8F5] text-xs text-[#526058] leading-relaxed">
          También puedes pedir sin cuenta directamente desde tu carrito por WhatsApp.
        </div>
      </div>
    </div>
  )
}

export default LoginPage
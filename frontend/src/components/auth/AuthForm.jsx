import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { Brand } from '../common/Navigation'
import hills from '../../assets/hills.jpg'

const fields = [
  { name: 'fullName', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email address', autoComplete: 'email' },
  { name: 'password', label: 'Password' },
  { name: 'confirm', label: 'Confirm password' },
]

function validate(form, values, register) {
  const errors = {}
  if (register && !values.fullName.trim()) errors.fullName = 'Enter your full name.'
  if (!values.email.trim()) errors.email = 'Enter your email address.'
  else if (form.elements.email.validity.typeMismatch) errors.email = 'Enter a valid email address.'
  if (!values.password.trim()) errors.password = 'Enter your password.'
  else if (register && values.password.length < 8) errors.password = 'Use at least 8 characters.'
  if (register) {
    if (!values.confirm) errors.confirm = 'Confirm your password.'
    else if (values.password !== values.confirm) errors.confirm = 'Passwords must match.'
  }
  return errors
}

export default function AuthForm({ register = false }) {
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [visible, setVisible] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const inputs = register ? fields : fields.slice(1, 3)
  const action = register ? 'Register' : 'Login'

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const issues = validate(form, values, register)
    setErrors(issues)
    setSubmitted(true)
    const first = Object.keys(issues)[0]
    if (first) form.elements[first].focus()
  }

  function update(event) {
    const { name, value, form } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (submitted || Object.keys(errors).length) setErrors(validate(form, next, register))
    setSubmitted(false)
  }

  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden bg-navy lg:block">
        <img src={hills} alt="" className="absolute size-full object-cover" />
        <div className="absolute inset-0 flex items-end bg-linear-to-t from-navy to-transparent p-14">
          <p className="text-5xl font-bold tracking-tight text-white">Plan smarter.<br />Travel better<span className="text-emerald">.</span></p>
        </div>
      </div>
      <div className="m-auto w-full max-w-lg px-6 py-10 sm:px-12">
        <Brand to="/" />
        <h1 className="mt-10 mb-6 text-4xl font-bold tracking-tight">{register ? 'Create your account' : 'Welcome back'}</h1>
        <form noValidate onSubmit={submit} className="space-y-5">
          {inputs.map(({ name, label, autoComplete }) => {
            const secret = !autoComplete
            const Toggle = visible[name] ? EyeOff : Eye
            return (
              <div key={name}>
                <label className="text-sm font-semibold" htmlFor={name}>{label}</label>
                <div className="relative mt-2">
                  <input id={name} name={name} required value={values[name]} onChange={update}
                    type={secret ? (visible[name] ? 'text' : 'password') : autoComplete === 'email' ? 'email' : 'text'}
                    autoComplete={autoComplete || (register ? 'new-password' : 'current-password')}
                    aria-invalid={!!errors[name]} aria-describedby={errors[name] ? name + '-error' : undefined}
                    className="w-full rounded-xl border border-slate-300 py-3 pr-12 pl-4 outline-green-700 aria-invalid:border-red-700" />
                  {secret && (
                    <button type="button" aria-label={`${visible[name] ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
                      className="absolute inset-y-0 right-0 px-4 text-slate-600 hover:text-green-700"
                      onClick={() => setVisible({ ...visible, [name]: !visible[name] })}>
                      <Toggle size={19} />
                    </button>
                  )}
                </div>
                {errors[name] && <p role="alert" id={name + '-error'} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
              </div>
            )
          })}
          <button className="action w-full">{action} <ArrowRight size={18} /></button>
          <div role="status">
            {submitted && !Object.keys(errors).length && (
              <p className="rounded-xl bg-green-50 p-4">Validation passed. Authentication is not connected yet. {register ? 'No account was created.' : 'You are still signed out.'}</p>
            )}
          </div>
        </form>
        <div className="text-center text-sm">
          {register ? 'Already have an account?' : 'New to TripPilot AI?'}{' '}
          <Link className="font-semibold text-green-700 underline" to={register ? '/login' : '/register'}>{register ? 'Login' : 'Register'}</Link>
          <Link to="/dashboard" className="mt-6 block text-slate-600 underline">Dashboard preview (no login required)</Link>
        </div>
      </div>
    </main>
  )
}

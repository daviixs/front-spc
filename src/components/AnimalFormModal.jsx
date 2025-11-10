import { useEffect, useState } from 'react'

const emptyForm = {
  name: '',
  gender: '',
  age: '',
  type: '',
  rescueDate: '',
  kennel: '',
  description: '',
  photoUrl: '',
}

function AnimalFormModal({ open, onClose, onSubmit }) {
  const [formValues, setFormValues] = useState(emptyForm)

  useEffect(() => {
    if (open) {
      setFormValues(emptyForm)
    }
  }, [open])

  if (!open) {
    return null
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formValues)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-8 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(15,23,42,0.35)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-transparent p-2 text-slate-400 transition hover:border-slate-200 hover:bg-slate-50 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          aria-label="Fechar formulário"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="m7 7 10 10M7 17 17 7" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid gap-8 px-8 py-10 lg:grid-cols-[1.35fr_1fr]">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <header className="space-y-1">
              <h2 className="text-2xl font-semibold text-slate-800">
                Novo Animal
              </h2>
              <p className="text-sm text-slate-500">
                Preencha os dados para registrar um novo animal resgatado.
              </p>
            </header>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Nome"
                  name="name"
                  placeholder="Ex: Belinha"
                  value={formValues.name}
                  onChange={handleChange}
                  required
                />
                <Field
                  label="Sexo"
                  name="gender"
                  placeholder="Fêmea ou Macho"
                  value={formValues.gender}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Idade"
                  name="age"
                  placeholder="Ex: 2 anos"
                  value={formValues.age}
                  onChange={handleChange}
                />
                <Field
                  label="Tipo"
                  name="type"
                  placeholder="Cão SRD, Gato, etc."
                  value={formValues.type}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Data do resgate"
                  name="rescueDate"
                  type="date"
                  value={formValues.rescueDate}
                  onChange={handleChange}
                />
                <Field
                  label="Canil"
                  name="kennel"
                  placeholder="Nome do canil"
                  value={formValues.kennel}
                  onChange={handleChange}
                />
              </div>

              <Field
                label="URL da foto"
                name="photoUrl"
                placeholder="Cole aqui o link da foto do animal"
                value={formValues.photoUrl}
                onChange={handleChange}
              />

              <Field
                label="Descrição"
                name="description"
                placeholder="Compartilhe histórico, cuidados e comportamento."
                value={formValues.description}
                onChange={handleChange}
                multiline
              />
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-2xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Salvar animal
              </button>
            </div>
          </form>

          <div className="flex flex-col items-center justify-center gap-6 text-center">
            <div className="grid place-items-center">
              <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-white shadow-[0_12px_25px_rgba(15,23,42,0.18)]">
                <img
                  src={
                    formValues.photoUrl ||
                    'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&q=80'
                  }
                  alt="Pré-visualização do animal"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <p className="text-xs text-slate-500">
              A foto será atualizada automaticamente sempre que um link válido
              for informado.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  multiline = false,
  required = false,
}) {
  const baseClasses =
    'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 transition focus:bg-white focus:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200'

  if (multiline) {
    return (
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
        {label}
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          className={`${baseClasses} resize-none`}
        />
      </label>
    )
  }

  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-slate-600">
      {label}
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        required={required}
        className={baseClasses}
      />
    </label>
  )
}

export default AnimalFormModal


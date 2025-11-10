function AnimalCard({ animal }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.12)]">
      <div className="h-44 w-full overflow-hidden bg-slate-200">
        <img
          src={animal.photoUrl}
          alt={`Foto do animal ${animal.name}`}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 px-6 py-5">
        <div className="space-y-1 text-sm text-slate-500">
          <p>
            <span className="font-medium text-slate-700">Nome:</span>{' '}
            {animal.name || '—'}
          </p>
          <p>
            <span className="font-medium text-slate-700">Sexo:</span>{' '}
            {animal.gender || '—'}
          </p>
          <p>
            <span className="font-medium text-slate-700">Idade:</span>{' '}
            {animal.age || '—'}
          </p>
        </div>

        <dl className="mt-auto space-y-1 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
          {animal.type && (
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-slate-600">Tipo</dt>
              <dd>{animal.type}</dd>
            </div>
          )}
          {animal.rescueDate && (
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-slate-600">Resgate</dt>
              <dd>{animal.rescueDate}</dd>
            </div>
          )}
          {animal.kennel && (
            <div className="flex justify-between gap-2">
              <dt className="font-medium text-slate-600">Canil</dt>
              <dd>{animal.kennel}</dd>
            </div>
          )}
        </dl>
      </div>
    </article>
  )
}

export default AnimalCard


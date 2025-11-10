function AddAnimalCard({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col items-center justify-center gap-5 rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-slate-500 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:border-emerald-400 hover:text-emerald-500 hover:shadow-[0_16px_40px_rgba(16,185,129,0.18)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-4xl font-light text-emerald-500 shadow-inner shadow-slate-200 transition group-hover:border-emerald-300 group-hover:bg-white">
        +
      </span>
      <span className="text-center text-sm font-medium">Adicionar Animal</span>
    </button>
  )
}

export default AddAnimalCard


import { useMemo, useState } from 'react'
import AnimalGrid from './components/AnimalGrid'
import AnimalFormModal from './components/AnimalFormModal'

function App() {
  const [animals, setAnimals] = useState(() => [
    {
      id: 1,
      name: 'Belinha',
      gender: 'Fêmea',
      age: '2 anos',
      type: 'Cão SRD',
      rescueDate: '12/04/2024',
      kennel: 'Canil Esperança',
      description:
        'Muito dócil, adora crianças e passeios curtos. Resgatada em bom estado de saúde.',
      photoUrl:
        'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80',
    },
  ])

  const [isFormOpen, setIsFormOpen] = useState(false)

  const totalSlots = 8
  const availableSlots = useMemo(
    () => Math.max(0, totalSlots - animals.length),
    [animals.length],
  )

  const handleAddAnimalClick = () => setIsFormOpen(true)

  const handleCloseForm = () => setIsFormOpen(false)

  const handleSubmitAnimal = (formData) => {
    const {
      name,
      gender,
      age,
      type,
      rescueDate,
      kennel,
      description,
      photoUrl,
    } = formData

    const newAnimal = {
      id: `${Date.now()}-${Math.round(Math.random() * 1e6)}`,
      name: name.trim(),
      gender: gender.trim(),
      age: age.trim(),
      type: type.trim(),
      rescueDate: rescueDate.trim(),
      kennel: kennel.trim(),
      description: description.trim(),
      photoUrl:
        photoUrl.trim() ||
        'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80',
    }

    setAnimals((prev) => [newAnimal, ...prev].slice(0, totalSlots))
    setIsFormOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold text-slate-800">
            Painel de Animais
          </h1>
          <p className="text-slate-500">
            Gerencie os animais disponíveis para adoção e registre novos
            resgates.
          </p>
        </header>

        <AnimalGrid
          animals={animals}
          availableSlots={availableSlots}
          onAddAnimal={handleAddAnimalClick}
        />
      </div>

      <AnimalFormModal
        open={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmitAnimal}
      />
    </div>
  )
}

export default App

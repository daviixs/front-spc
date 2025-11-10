import AnimalCard from './AnimalCard'
import AddAnimalCard from './AddAnimalCard'

function AnimalGrid({ animals, availableSlots, onAddAnimal }) {
  return (
    <section>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {animals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}

        {Array.from({ length: availableSlots }).map((_, index) => (
          <AddAnimalCard key={`add-${index}`} onClick={onAddAnimal} />
        ))}
      </div>
    </section>
  )
}

export default AnimalGrid


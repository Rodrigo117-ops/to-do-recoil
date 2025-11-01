import { useRecoilState } from 'recoil'
import { todoFilterAtom } from '../atoms/todoAtoms'

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(todoFilterAtom)

  const Btn = ({ value, label }) => (
    <button
      onClick={() => setFilter(value)}
      className={filter === value ? 'active' : ''}
      aria-pressed={filter === value}
    >
      {label}
    </button>
  )

  return (
    <div className="row filters">
      <span className="muted">Filtros:</span>
      <Btn value="all" label="Todas" />
      <Btn value="done" label="Concluídas" />
      <Btn value="pending" label="Pendentes" />
    </div>
  )
}

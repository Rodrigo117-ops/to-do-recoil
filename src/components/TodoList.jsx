import { useRecoilValue } from 'recoil'
import { filteredTodoListSelector } from '../selectors/todoSelectors'
import TodoItem from './TodoItem'

export default function TodoList() {
  const filtered = useRecoilValue(filteredTodoListSelector)

  if (filtered.length === 0) {
    return <div className="empty">Nada por aqui…</div>
  }

  return (
    <ul>
      {filtered.map(t => <TodoItem key={t.id} todo={t} />)}
    </ul>
  )
}

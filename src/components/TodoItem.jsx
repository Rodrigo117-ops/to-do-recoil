import { useRecoilState } from 'recoil'
import { todoListAtom } from '../atoms/todoAtoms'

export default function TodoItem({ todo }) {
  const [, setList] = useRecoilState(todoListAtom)

  const toggle = () => {
    setList(old => old.map(t => t.id === todo.id ? { ...t, done: !t.done } : t))
  }

  const remove = () => {
    setList(old => old.filter(t => t.id !== todo.id))
  }

  return (
    <li className="todo">
      <input type="checkbox" checked={todo.done} onChange={toggle} />
      <span className={todo.done ? 'flex-1 text-through' : 'flex-1'} style={{flex:1}}>{todo.text}</span>
      <button onClick={remove}>Remover</button>
    </li>
  )
}

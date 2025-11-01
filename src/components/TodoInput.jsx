import { useState } from 'react'
import { useRecoilState } from 'recoil'
import { todoListAtom } from '../atoms/todoAtoms'

export default function TodoInput() {
  const [list, setList] = useRecoilState(todoListAtom)
  const [text, setText] = useState('')

  const addTodo = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    const id = `${Date.now()}-${Math.random().toString(36).slice(2,7)}`
    setList([{ id, text: trimmed, done: false }, ...list])
    setText('')
  }

  const onEnter = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  return (
    <div className="row">
      <input
        type="text"
        placeholder="Digite uma tarefa e pressione Enter"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onEnter}
      />
      <button className="primary" onClick={addTodo}>Adicionar</button>
    </div>
  )
}

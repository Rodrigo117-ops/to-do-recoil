import { selector } from 'recoil'
import { todoListAtom, todoFilterAtom } from '../atoms/todoAtoms'

// Retorna a lista filtrada com base no filtro selecionado
export const filteredTodoListSelector = selector({
  key: 'filteredTodoListSelector',
  get: ({ get }) => {
    const list = get(todoListAtom)
    const filter = get(todoFilterAtom)
    if (filter === 'done') return list.filter(t => t.done)
    if (filter === 'pending') return list.filter(t => !t.done)
    return list // all
  },
})

import { atom } from 'recoil'

// Lista de tarefas
export const todoListAtom = atom({
  key: 'todoListAtom',
  default: /** @type {Array<{id:string, text:string, done:boolean}>} */ ([]),
})

// Filtro atual: 'all' | 'done' | 'pending'
export const todoFilterAtom = atom({
  key: 'todoFilterAtom',
  default: 'all',
})

import { useEffect } from 'react'
import { useRecoilState } from 'recoil'
import { todoListAtom } from '../atoms/todoAtoms'

// Sincroniza a lista de tarefas com o localStorage
export default function useLocalStorageSync() {
  const [list, setList] = useRecoilState(todoListAtom)

  // Carrega na montagem
  useEffect(() => {
    try {
      const raw = localStorage.getItem('todos-recoil')
      if (raw) setList(JSON.parse(raw))
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Salva quando a lista muda
  useEffect(() => {
    try {
      localStorage.setItem('todos-recoil', JSON.stringify(list))
    } catch {}
  }, [list])
}

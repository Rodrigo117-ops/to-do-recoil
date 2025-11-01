import TodoInput from './components/TodoInput'
import TodoFilters from './components/TodoFilters'
import TodoList from './components/TodoList'
import useLocalStorageSync from './hooks/useLocalStorageSync'
import './index.css'

export default function App() {
  useLocalStorageSync()

  return (
    <div className="container">
      <div className="panel">
        <header className="row" style={{justifyContent:'space-between'}}>
          <h1>To‑Do List (Recoil)</h1>
          <TodoFilters />
        </header>

        <div className="space" />

        <TodoInput />

        <div className="space" />

        <TodoList />
      </div>
    </div>
  )
}

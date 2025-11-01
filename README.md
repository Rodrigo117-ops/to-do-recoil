# To‑Do List com Recoil (Vite + React)

Este projeto implementa uma lista de tarefas com **Recoil**:
- Adicionar tarefas
- Listar tarefas
- Marcar como concluídas
- Remover tarefas
- Filtrar por: todas, concluídas e pendentes
- Estado global via Recoil (átomos e seletor)
- Persistência simples no `localStorage`

## Requisitos
- Node.js 18+
- npm

## Como rodar
```bash
npm i
npm run dev
```

> Caso você tenha criado o projeto do zero com Vite, basta copiar a pasta `src/` e os arquivos `index.html`, `package.json` e `vite.config.js` por cima do seu projeto. Se preferir, use este repositório como ponto de partida.

## Estrutura
```
src/
  atoms/
    todoAtoms.js
  selectors/
    todoSelectors.js
  components/
    TodoFilters.jsx
    TodoInput.jsx
    TodoItem.jsx
    TodoList.jsx
  hooks/
    useLocalStorageSync.js
  App.jsx
  index.css
  main.jsx
index.html
package.json
vite.config.js
```

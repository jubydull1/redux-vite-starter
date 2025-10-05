import Counter from './features/counter/Counter'
import Todos from './features/todos/Todos'

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>React + Redux Toolkit • Mini Project</h1>
        <div className="badge">Hooks-based (v16.8+) with useSelector / useDispatch</div>
      </header>

      <div className="grid">
        <Counter />
        <Todos />
      </div>

      <div className="footer">
        Tip: In real apps, slices live in separate files and async logic uses thunks/RTK Query.
      </div>
    </div>
  )
}

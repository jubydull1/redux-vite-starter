import { useDispatch, useSelector } from 'react-redux'
import { addTodoAsync, toggle, remove, clearDone } from './todosSlice'
import { useState } from 'react'

export default function Todos() {
  const { items, status, error } = useSelector(s => s.todos)
  const dispatch = useDispatch()
  const [title, setTitle] = useState('')

  const addTodo = async () => {
    await dispatch(addTodoAsync(title))
    setTitle('')
  }

  return (
    <div className="card">
      <h2>Todos</h2>
      <div style={{display:'flex', gap:8}}>
        <input className="input" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Add a task..." />
        <button className="btn" onClick={addTodo} disabled={status==='loading'}>{status==='loading'?'Saving...':'Add'}</button>
      </div>

      {error && <div style={{color:'#b91c1c', fontSize:12, marginTop:6}}>{error}</div>}

      <ul style={{display:'flex', flexDirection:'column', gap:8, marginTop:8, paddingLeft:0}}>
        {items.length === 0 && <li className="badge">No todos yet — add one above.</li>}
        {items.map(t => (
          <li key={t.id} style={{display:'flex', alignItems:'center', gap:8}}>
            <input type="checkbox" checked={t.done} onChange={()=>dispatch(toggle(t.id))} />
            <span className={t.done ? 'todo-done' : ''} style={{flex:1}}>{t.title}</span>
            <button className="btn" onClick={()=>dispatch(remove(t.id))}>Delete</button>
          </li>
        ))}
      </ul>

      {items.some(t => t.done) && (
        <button className="btn" onClick={()=>dispatch(clearDone())}>Clear completed</button>
      )}
    </div>
  )
}

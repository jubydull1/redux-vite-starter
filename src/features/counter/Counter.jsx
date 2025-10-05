import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset, addBy } from './counterSlice'
import { useState } from 'react'

export default function Counter() {
  const value = useSelector((s) => s.counter.value)
  const dispatch = useDispatch()
  const [step, setStep] = useState(1)

  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Counter</h2>
        <button className="btn" onClick={() => dispatch(reset())}>Reset</button>
      </div>

      <div className="counter-value">{value}</div>

      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8}}>
        <button className="btn" onClick={() => dispatch(decrement())}>-1</button>
        <button className="btn" onClick={() => dispatch(increment())}>+1</button>
      
        <button className="btn" onClick={() => dispatch(addBy(Number(step)||0))}>
            {Number(step) > 0 ? `+${Number(step)}`: Number(step) < 0? `- ${Math.abs(Number(step))}`: '0'}
        </button>
      </div>

      <div style={{display:'flex', gap:8, alignItems:'center', marginTop:8}}>
        <label className="badge">Step</label>
        <input className="input" type="number" value={step} onChange={(e)=>setStep(e.target.value)} style={{width:100}}/>
      </div>

      <div className="badge">State lives in Redux; UI uses useSelector/useDispatch.</div>
    </div>
  )
}

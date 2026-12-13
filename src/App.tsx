import { useEffect, useState } from 'react'

function App() {
  const [maxCPS, setMaxCPS] = useState(10)
  const [minCPS, setMinCPS] = useState(3)
  const [CPS, setCPS] = useState(0)
  const [runTimeout, setRunTimeout] = useState(false)
  const [allowClick, setAllowClick] = useState(true)
  const [random, setRandom] = useState(0)

  useEffect(()=> {
    const r = Math.floor(Math.random() * (maxCPS - minCPS + 1)) + minCPS
    setRandom(r)
  }, [])

  useEffect(()=> {
    if (!runTimeout) return

    const timeout = setTimeout(()=> {
      setAllowClick(false)
    }, 1000)

    return ()=> clearTimeout(timeout)
  }, [runTimeout])

  return (
    <>
      <h1>CPS Math</h1>
      <h2>Max CPS</h2>
      <input type="number" min={3} defaultValue={10} onInput={e => setMaxCPS(e.currentTarget.valueAsNumber)} />
      <h2>Min CPS</h2>
      <input type="number" min={1} defaultValue={3} onInput={e => setMaxCPS(e.currentTarget.valueAsNumber)} />
      Range: {minCPS}..{maxCPS} <br />

      {random}

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10
        }}
      >
        <span>10</span>
        <span>+</span>
        <span>x</span>
        <span>=</span>
        <span>{random + 10}</span>
      </div>

      <button 
        style={{ 
          background: allowClick ? '#ce4040' : '#802a2a', 
          border: 'none', 
          fontSize: 50 
        }}
        onClick={()=> {
          if (!runTimeout) setRunTimeout(true)
          if (!allowClick) return

          setCPS(CPS => CPS + 1)
        }}
      >
        x
      </button>
      {CPS} <br />
      {allowClick ? 'true' : 'false'}
    </>
  )
}

export default App
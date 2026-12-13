import { useEffect, useState } from 'react'

interface Props {
  min: number,
  max: number
}

const Formula: React.FC<Props> = ({ max, min })=> {
  const [CPS, setCPS] = useState(0)
  const [runTimeout, setRunTimeout] = useState(false)
  const [allowClick, setAllowClick] = useState(true)
  const [random, setRandom] = useState(0)

  const expected = random + 10
  const recived = 10 + CPS
  const diff = expected - recived

  useEffect(()=> {
    const r = Math.floor(Math.random() * (max - min + 1)) + min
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
      {allowClick ? '' : 
        diff === 0 ? 'You get exaclty' : <span>You pass the {expected} for {diff}</span>
      }
    </>
  )
}

function App() {
  const [maxCPS, setMaxCPS] = useState(10)
  const [minCPS, setMinCPS] = useState(3)
  const [renderFormula, setRenderFormula] = useState(false)

  return (
    <>
      <h1>CPS Math</h1>
      {
        !renderFormula
        ? <>
            <h2>Max CPS</h2>
            <input type="number" min={3} defaultValue={10} onInput={e => setMaxCPS(e.currentTarget.valueAsNumber)} />
            <h2>Min CPS</h2>
            <input type="number" min={1} defaultValue={3} onInput={e => setMinCPS(e.currentTarget.valueAsNumber)} />
            Range: {minCPS}..{maxCPS} <br />
            
            <button 
              style={{
                background: '#307e9c', 
                border: 'none', 
                fontSize: 30,
                padding: 10
              }}
              onClick={()=> setRenderFormula(true)}
            >
              Render Formula
            </button>
          </>
        : <Formula min={minCPS} max={maxCPS} />
      }
    </>
  )
}

export default App
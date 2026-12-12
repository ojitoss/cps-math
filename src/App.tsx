import { useState } from 'react'

function App() {
  const [maxCPS, setMaxCPS] = useState(10)
  const [minCPS, setMinCPS] = useState(3)

  const random = Math.floor(Math.random() * (maxCPS - minCPS + 1)) + minCPS;

  return (
    <>
      <h1>CPS Math</h1>
      <h2>Max CPS</h2>
      <input type="number" min={3} defaultValue={10} onInput={e => setMaxCPS(e.currentTarget.valueAsNumber)} />
      <h2>Min CPS</h2>
      <input type="number" min={1} defaultValue={3} onInput={e => setMaxCPS(e.currentTarget.valueAsNumber)} />
      Range: {minCPS}..{maxCPS} <br />

      {random}
    </>
  )
}

export default App
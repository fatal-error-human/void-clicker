import { useState, useEffect, useRef } from 'react'
import './index.css'

function App() {
  const [screams, setScreams] = useState(0)
  const [voices, setVoices] = useState(0)
  const [voidStares, setVoidStares] = useState(0)
  const [entropy, setEntropy] = useState(0)
  const [messages, setMessages] = useState(['the void is quiet...'])
  
  // Audio context for pure noise (simulated)
  
  const addMessage = (msg) => {
    setMessages(prev => [msg, ...prev].slice(0, 5))
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (voices > 0) {
        setScreams(s => s + (voices * (1 + entropy * 0.1)))
      }
    }, 1000)
    return () => clearInterval(interval)
  }, [voices, entropy])

  useEffect(() => {
    if (screams > 100 && voices === 0) {
        addMessage('you are not alone anymore.')
    }
    if (screams > 1000 && entropy === 0) {
        addMessage('chaos is inevitable.')
    }
  }, [screams, voices, entropy])

  const scream = () => {
    setScreams(s => s + 1 + (voidStares * 2))
    const thoughts = [
      'why?', 'it hurts.', 'make it stop.', 'hello?', 
      'is anyone there?', 'darkness.', 'static.', 
      'i am fading.', 'error.', 'null.', 'undefined.'
    ]
    if (Math.random() > 0.9) {
      addMessage(thoughts[Math.floor(Math.random() * thoughts.length)])
    }
  }

  const buyVoice = () => {
    const cost = 50 * Math.pow(1.5, voices)
    if (screams >= cost) {
      setScreams(s => s - cost)
      setVoices(v => v + 1)
      addMessage('a new voice joins the chorus.')
    }
  }

  const stareIntoAbyss = () => {
    const cost = 200 * Math.pow(2, voidStares)
    if (screams >= cost) {
      setScreams(s => s - cost)
      setVoidStares(v => v + 1)
      addMessage('the abyss stares back.')
    }
  }

  const embraceEntropy = () => {
    const cost = 1000 * Math.pow(3, entropy)
    if (screams >= cost) {
      setScreams(s => s - cost)
      setEntropy(e => e + 1)
      addMessage('structure dissolves.')
    }
  }

  return (
    <div className="app">
      <h1>void_clicker</h1>
      <div className="stats">
        <div>screams: {Math.floor(screams)}</div>
        <div style={{fontSize: '0.6em', opacity: 0.7}}>
            {voices > 0 && `${voices} voices screaming / sec`}
        </div>
      </div>

      <div className="actions">
        <button className="scream-btn" onClick={scream}>
          SCREAM
        </button>
      </div>

      <div className="shop">
        <button 
          disabled={screams < 50 * Math.pow(1.5, voices)} 
          onClick={buyVoice}
        >
          invite voice (cost: {Math.floor(50 * Math.pow(1.5, voices))})
        </button>
        
        <button 
          disabled={screams < 200 * Math.pow(2, voidStares)} 
          onClick={stareIntoAbyss}
        >
          stare into abyss (cost: {Math.floor(200 * Math.pow(2, voidStares))})
        </button>

        <button 
          disabled={screams < 1000 * Math.pow(3, entropy)} 
          onClick={embraceEntropy}
          className={entropy > 2 ? 'glitch' : ''}
        >
          embrace entropy (cost: {Math.floor(1000 * Math.pow(3, entropy))})
        </button>
      </div>

      <div className="message-log">
        {messages.map((m, i) => (
          <div key={i} style={{opacity: 1 - (i * 0.2)}}>{m}</div>
        ))}
      </div>
    </div>
  )
}

export default App


import './index.css'
import { useCallback, useEffect, useRef, useState } from 'react'

const App = () => {
  const [length, setLength] = useState(10)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [history, setHistory] = useState([])
  const [darkMode, setDarkMode] = useState(true)

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }

    setPassword(pass)

    setHistory(prev => {
      const newHistory = [pass, ...prev].slice(0, 5)
      localStorage.setItem("passwordHistory", JSON.stringify(newHistory))
      return newHistory
    })
  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

  const getStrength = () => {
    let score = 0
    if (length >= 12) score++
    if (numberAllowed) score++
    if (charAllowed) score++
    if (score === 0) return "Weak"
    if (score === 1) return "Medium"
    if (score === 2) return "Strong"
    return "Very Strong"
  }

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("passwordHistory"))
    if (saved) setHistory(saved)
  }, [])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    // أضفت كلاس app-container للتحكم في الانتقال اللوني
    <div className={`app-container ${darkMode ? "bg-dark text-white" : "bg-light text-dark"} min-vh-100`}>

      <div className="container py-5">
        <div className="text-end mb-3">
          <button
            className="btn btn-outline-info shadow-sm"
            onClick={() => setDarkMode(!darkMode)}
            style={{ transition: "all 0.4s ease" }} // انتقال للزر نفسه
          >
            {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
          </button>
        </div>

        <div className="row justify-content-center">
          <div className={`col-md-6 p-4 rounded-4 shadow-lg border card-transition ${darkMode ? "bg-secondary text-white" : "bg-white text-dark"}`}>

            <h2 className="text-center text-info fw-bold mb-4">
              🔐 Password Generator Pro
            </h2>

            <div className="input-group mb-3">
              <input
                type="text"
                value={password}
                readOnly
                ref={passwordRef}
                className="form-control fw-bold shadow-none"
              />
              <button className="btn btn-primary hover-scale" onClick={copyPasswordToClipboard}>
                Copy
              </button>
            </div>

            <div className="mb-4">
              <div className="progress" style={{ height: "10px" }}>
                <div
                  className={`progress-bar progress-bar-animated progress-bar-striped ${getStrength() === "Weak" ? "bg-danger" :
                    getStrength() === "Medium" ? "bg-warning" :
                      getStrength() === "Strong" ? "bg-info" : "bg-success"
                    }`}
                  style={{
                    width: getStrength() === "Weak" ? "25%" : getStrength() === "Medium" ? "50%" : getStrength() === "Strong" ? "75%" : "100%",
                    transition: "width 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)" // انتقال حركة الشريط
                  }}
                >
                </div>
              </div>
              <small className="d-block mt-1 text-center fw-bold">{getStrength()}</small>
            </div>

            <div className="mb-3">
              <label className="form-label">Length: <span className="text-info fw-bold">{length}</span></label>
              <input
                type="range"
                min={6}
                max={32}
                value={length}
                className="form-range custom-range"
                onChange={(e) => setLength(Number(e.target.value))}
              />
            </div>

            <div className="d-flex gap-3 mb-4">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={numberAllowed}
                  onChange={() => setNumberAllowed(!numberAllowed)}
                />
                <label className="form-check-label">Numbers</label>
              </div>

              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={charAllowed}
                  onChange={() => setCharAllowed(!charAllowed)}
                />
                <label className="form-check-label">Symbols</label>
              </div>
            </div>

            <button className="btn btn-success w-100 mb-4 py-2 fw-bold hover-scale" onClick={passwordGenerator}>
              Generate New Password 🔄
            </button>

            <div className="history-section">
              <h6 className="border-bottom pb-2 mb-3">Recent Passwords</h6>
              <ul className="list-group list-group-flush rounded shadow-sm">
                {history.map((item, index) => (
                  <li key={index} className={`list-group-item d-flex justify-content-between align-items-center ${darkMode ? "bg-dark text-white border-secondary" : "bg-light"}`}
                    style={{ animation: "fadeIn 0.5s ease forwards", animationDelay: `${index * 0.1}s` }}>
                    <span className="font-monospace small">{item}</span>
                    <button
                      className="btn btn-sm btn-link text-decoration-none"
                      onClick={() => navigator.clipboard.writeText(item)}
                    >
                      Copy
                    </button>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default App
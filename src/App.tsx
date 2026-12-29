import pompompurinGif from './assets/pompompurin.gif'
import './App.css'

function App() {
  return (
    <div>
      <img src={pompompurinGif} className="pompompurin" alt="Pompompurin" />
      <h1>blonk: a screen time app</h1>
      <p>coming soon to an iOS device near you</p>
      <p>for more info, email us at <a href="mailto:hello@blonk.app">hello@blonk.app</a></p>
      <p><a href="/privacy/">privacy policy</a></p>
    </div>
  )
}

export default App


import './App.css'

function App() {
  let a = prompt('your name:')

  let date = new Date()

  let day = date.getDay()



  let c = Math.floor(Math.random() * 101);

  let body = document.querySelector('body').style.background = b




  return (
    <>
      <div className="box">
        <h1>Your name <br /> {a}</h1>
        <br /><br />
        <h2>This is the day{day}</h2>
        <br /><br />
        <h3>Random{c}</h3>
      </div>

    </>
  )
}

export default App

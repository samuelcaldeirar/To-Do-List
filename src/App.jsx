import ToDo from './components/Todo/ToDo.jsx'
import Pomodoro from './components/Pomodoro/Pomodoro.jsx'

import "./App.css"



function App () {
  return (
    <div className='caderno'>
      <div className='pagina'>
        <ToDo />
        <Pomodoro />
      </div>
    </div>
  )
};

export default App;

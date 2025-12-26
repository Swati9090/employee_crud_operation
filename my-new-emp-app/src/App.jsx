
import { useState } from 'react'
import './App.css'
import CounterApp from './components/CounterApp'
import FormComponent from './components/FormComponent'
import Homepage from './components/Homepage'
import ShowEmployees from './components/ShowEmployees'

function App() {
let [refresh, setRefresh] = useState(false);

  return (
    <>

     <ShowEmployees refresh={refresh}/>
     <br /><br />
     <Homepage/>
     <CounterApp/>
    </>
  )
}

export default App

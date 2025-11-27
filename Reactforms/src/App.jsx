import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [firstName, setFirstName] = useState('');
  // const [lastName, setLastName] = useState('');
  // console.log(firstName);
  // console.log(lastName);
  // function onchangehandler(event) {
  //   console.log(event.target.value);
  //   setFirstName(event.target.value);
  // }
  // function onlastNameChangeHandler(event) {
  //   console.log(event.target.value);
  //   setLastName(event.target.value);
  // }
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: ''
  });
  function changeHandler(event) {
  }

  return (
    <>
      <div className='App'>
        <form>
          <input type="text" placeholder="yourname" onChange={changeHandler}></input>
          <input type="text" placeholder="yourname" onChange={changeHandler}></input>
        </form>
      </div>
    </>
  )
}

export default App

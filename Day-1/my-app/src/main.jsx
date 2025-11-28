import { StrictMode } from 'react' //protect purpose wrap our code while render it
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Greeting from './Greeting.jsx'
import Class from './Class.jsx'
import Function from './Function.jsx'
import Letter from './Camelcase.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Greeting />
    <Class />
    <Function />
    <Letter />
  </StrictMode>,
)

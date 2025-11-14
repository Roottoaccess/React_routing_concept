import './App.css'
import Home from './components/home.jsx'
import Info from './components/info.jsx'
import Contact from './components/contact.jsx'
import Error from './components/error.jsx'
import {Routes, Route, Link} from 'react-router-dom'
function App() {

  return (
    <>
      {/* <Home />
      <Info />
      <Contact /> */}

        <nav>
          <ul>
            <li>
              <Link to='/'>Home</Link>
            </li>
          </ul>
          <ul>
            <li>
              <Link to='/info'>Info</Link>
            </li>
          </ul>
          <ul>
            <li>
              <Link to='/contact'>Contact</Link>
            </li>
          </ul>
        </nav>

      <Routes>
        <Route path='/' element={<Home></Home>}/>
        <Route path='/info' element={<Info></Info>}/>
        <Route path='/contact' element={<Contact></Contact>}/>
        <Route path='*' element={<Error></Error>}/>
      </Routes>
    </>
  )
}
export default App
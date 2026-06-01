import {Route, Routes} from 'react-router-dom'
import House from './Components/House'
import Nohome from './Components/Nohome'

const App = () => {
  return (
   <>
   <Routes>
        <Route path="/" element={<House />} />
        <Route path='/nohome' element={<Nohome />} />
      </Routes>
   </>
  )
}

export default App

import {useNavigate} from 'react-router-dom'
import './houase.css'

const House = () => {
  const navigate = useNavigate()

  const iralotro = () => {
    navigate('/nohome')
  }
  return (
    <div className='house'>
      <h1>what happend</h1>
      <button onClick={iralotro}>bienvenido a tu h</button>
    </div>
  )
}

export default House

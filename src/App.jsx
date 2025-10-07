import  'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Navgbar from './Components/Navbar/Navgbar';
import Homepage from './Components/Homepage/Homepage';
import CardMenu from './Components/Homepage/CardMenu';
import Fishcurry from './Components/Menu/Fishcurry';
import FoodCard from './Components/Menu/FoodCard';
function App() {


  return (
    <>
      <Navgbar />
      <Homepage />
      <CardMenu />
      <Fishcurry />
      <FoodCard/>
    </>
  )
}

export default App

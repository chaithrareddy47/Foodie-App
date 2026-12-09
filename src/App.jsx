
import Header from "./components/Header"
import Body from "./components/Body"
import { BrowserRouter, Routes,Route ,Link} from "react-router"
import About from "./components/About"
import Contact from "./components/Contact"
import Cart from "./components/Cart"


const App = () => {
  return (
  
    <BrowserRouter>
  
<Header/>
    <Routes>
      <Route path="/" element={<Body/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/cart" element={<Cart/>}/>
    </Routes>
    </BrowserRouter>
    
  
  )
}



export default App

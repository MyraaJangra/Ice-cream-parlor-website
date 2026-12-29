import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";


function App(){
  return(
  <>
  <Router>
    < NavBar/>
    <div className="container my-4">
    <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={< Contact/>}/>
    
    </Routes>
    </div>
  </Router>
  
  </>
  )
}
export default App
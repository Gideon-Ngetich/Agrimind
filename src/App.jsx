import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home "
import ContactUs from "./pages/ContactUs"

function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" Component={Home}/>
        <Route path='/contactus' Component={ContactUs} />
      </Routes>
   </BrowserRouter>
  )
}

export default App

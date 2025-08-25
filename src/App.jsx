import { BrowserRouter, Routes, Route} from "react-router-dom";
import Program from "./program";
import Home from "./home";

function App() {
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Home" element={<Home/>}/>
      <Route path="/Program" element={<Program/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
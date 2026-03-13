import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CoverLetterEditor from "./pages/CoverLetterEditor";

export default function App() {

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/cover-letter" element={<CoverLetterEditor/>}/>

</Routes>

</BrowserRouter>

)

}
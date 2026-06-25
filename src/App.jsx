import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header1 from "./component/Header1";
import Footer1 from "./component/Footer1";

import Home1 from "./Pages/Home1";
import Books from "./Pages/Books";
import About from "./Pages/About";
import Contact from "./Pages/Contact";


function App() {
  return (
    <BrowserRouter>
      <Header1 />

      <Routes>
        <Route path="/" element={<Home1 />} />
        <Route path="/books" element={<Books />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer1 />
    </BrowserRouter>
  );
}

export default App;
import { BrowserRouter as Router, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Bonjour from "./components/Bonjour";
import About from "./components/About";
import Contact from "./components/Contact";
import Exo2 from "./components/exo2";

function App() {
  return (
    <div className="App">
      <Router>
        <nav className="navbar">
          <div className="nav-title">NOVA</div>
          <ul className="nav-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/exo2">exo2</Link>
            </li>
          </ul>
        </nav>
        <p>here is the content of my website</p>
        <div className="content">
          <Routes>
            <Route path="/" element={<Bonjour name="nova" />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/exo2" element={<Exo2/>} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;

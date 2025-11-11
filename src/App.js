import { BrowserRouter as Router, Link, Route, Routes } from "react-router-dom";
import "./App.css";
import Bonjour from "./components/Bonjour";
import About from "./components/About";
import Contact from "./components/Contact";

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
          </ul>
        </nav>
        <p>here is the content of my website</p>
        <div className="content">
          <Routes>
            <Route path="/" element={<Bonjour name="nova" />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;

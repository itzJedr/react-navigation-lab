import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

// --- About Page ---
function About() {
  return <h2 className="text-primary text-center mt-4">About Page</h2>;
}

// --- Contact Page ---
function Contact() {
  return <h2 className="text-primary text-center mt-4">Contact Page</h2>;
}

// --- Services Page ---
function Services() {
  return (
    <div className="container text-center mt-5">
      <div className="alert alert-primary shadow-sm">
        <h2 className="mb-3">Our Services</h2>
        <p>
          We offer high-quality fitness and wellness products for home and gym use.
          Check out our manuals and guides for more details.
        </p>
        <a href="/files/manual.docx" className="btn btn-outline-primary mt-3" download>
          📘 Download Manual (DOCX)
        </a>
      </div>
    </div>
  );
}

// --- Home Page ---
function Home() {
  return (
    <div className="text-center mt-5">
      <div className="alert alert-info shadow-sm">
        <h2 className="text-primary">Welcome to the Home Page</h2>
        <p className="lead">
          Explore our resources and services designed to help you grow.
        </p>
      </div>

      <p>
        <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn btn-primary m-2">
          Go to React Docs
        </a>
      </p>

      <p>
        <a href="/files/guide.pdf" target="_blank" className="btn btn-outline-info m-2">
          📘 Download Guide (PDF)
        </a>
        <a href="/files/manual.docx" target="_blank" className="btn btn-outline-info m-2">
          📝 Download Manual (DOCX)
        </a>
      </p>

      <p>
        <a href="#section2" className="btn btn-success mt-3">
          Jump to Section 2 ↓
        </a>
      </p>

      <div style={{ marginTop: "250px" }} id="section2">
        <div className="alert alert-secondary shadow-sm">
          <h3 className="text-primary">Section 2</h3>
          <p>This is Section 2 — linked directly from the button above!</p>
        </div>
      </div>
    </div>
  );
}

// --- Main App ---
export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top shadow">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-5 pt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

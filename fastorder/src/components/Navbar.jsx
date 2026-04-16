import { Link } from "react-router-dom";
import "./App.css";
export default function Navbar() {
  return (
    <nav>
      <h2>FastOrder</h2>
      <div id="nav-link">
        <Link to="/">Home</Link>
        <Link to="/pagina2">Página2</Link>
        <Link to="/contato">Contato</Link>
      </div>
    </nav>
  );
}

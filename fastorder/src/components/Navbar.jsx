import { Link } from "react-router-dom";
import "../index.css";
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between  p-4 mb-6 border-b-1 border-gray-500">
      <h2 className="text-xl font-bold  p-1 ">Fast<span className="text-amber-400">Order</span></h2>

      <div className="flex gap-6  font-bold">
        <Link to="/" className="hover:underline">
          Home
        </Link>

        <Link to="/cardapio" className="hover:underline">
          Cardápio
        </Link>

        <Link to="/contato" className="hover:underline">
          Contato
        </Link>
      </div>
    </nav>
  );
}

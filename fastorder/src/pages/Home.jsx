import { Link } from "react-router-dom";
import "../index.css";
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-20 px-4">

      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Fast<span className="text-amber-400">Order</span>
      </h1>

      <p className="text-lg text-gray-600 max-w-xl mb-6">
        Sistema de cardápio digital para pequenos empreendimentos gastronômicos,
        facilitando pedidos, organização e atendimento ao cliente.
      </p>

      <Link to="/cardapio">
        <button className="bg-amber-400 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-500 transition">
          Ver Cardápio
        </button>
      </Link>

    </div>
  );
}
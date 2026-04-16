import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Bem-vindo ao FastOrder</h1>

      <img
        src="https://via.placeholder.com/600x200"
        alt="banner"
      />

      <p>
        O FastOrder é um sistema de cardápio digital que ajuda pequenos
        empreendimentos a organizarem seus pedidos e melhorarem o atendimento.
      </p>

      <Link to="/pagina2">
        <button>Explorar Página2</button>
      </Link>
    </div>
  );
}
import { useState } from "react";

export default function Cardapio() {
  const [carrinho, setCarrinho] = useState([]);

  const produtos = [
    { id: 1, nome: "Pizza Calabresa", preco: 30},
    { id: 2, nome: "Pizza Frango", preco: 28 },
    { id: 3, nome: "Hambúrguer Artesanal", preco: 20 },
    { id: 4, nome: "Batata Frita", preco: 12 },
  ];

  function adicionar(produto) {
    setCarrinho([...carrinho, produto]);
  }

  function total() {
    return carrinho.reduce((acc, item) => acc + item.preco, 0);
  }

  function finalizarPedido() {
    const itens = carrinho.map(p => p.nome).join(", ");
    const mensagem = `Olá,seu pedido: ${itens} | Total: R$ ${total()}`;
    const url = `https://wa.me/5599985557639?text=${encodeURIComponent(mensagem)}`;
    window.open(url);
  }

  return (
    <div className="min-h-screen bg-yellow-50 p-4">

      <h1 className="text-3xl font-bold text-center mb-6 text-yellow-600">
        Cardápio
      </h1>
      <div className="grid gap-4 md:grid-cols-2">

        {produtos.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl shadow-md p-4 flex justify-between items-center"
          >
            <div>
              <h2 className="text-lg font-semibold">{p.nome}</h2>
              <p className="text-yellow-600 font-bold">R$ {p.preco}</p>
            </div>

            <button
              onClick={() => adicionar(p)}
              className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg transition"
            >
              Adicionar
            </button>
          </div>
        ))}

      </div>
      <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">

        <h2 className="text-xl font-bold mb-4 text-yellow-600">
          Carrinho
        </h2>

        {carrinho.length === 0 ? (
          <p className="text-gray-500">Nenhum item adicionado</p>
        ) : (
          carrinho.map((item, index) => (
            <p key={index}>{item.nome} - R$ {item.preco}</p>
          ))
        )}
        <div className="mt-4 font-bold text-lg">
          Total: R$ {total()}
        </div>

      
        <button
          onClick={finalizarPedido}
          className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition"
        >
          Finalizar Pedido
        </button>

      </div>

    </div>
  );
}
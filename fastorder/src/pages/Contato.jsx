import { useState } from "react";

export default function Contato() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    mensagem: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Mensagem enviada!");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        
        <h1 className="text-2xl font-bold text-center mb-6">
          Fale Conosco
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Nome */}
          <div>
            <label className="block mb-1 font-medium">Nome</label>
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Digite seu nome"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Digite seu email"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Mensagem */}
          <div>
            <label className="block mb-1 font-medium">Mensagem</label>
            <textarea
              name="mensagem"
              value={form.mensagem}
              onChange={handleChange}
              placeholder="Digite sua mensagem"
              rows="4"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            ></textarea>
          </div>

        
          <button
            type="submit"
            className="w-full bg-amber-400 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Enviar Mensagem
          </button>

        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500 mb-2">Ou entre em contato:</p>
          <div className="flex justify-center gap-4 text-amber-400 font-medium">
            <span>WhatsApp</span>
            <span>instagram</span>
            <span>vludson1225@gmail.com</span>
          </div>
        </div>

      </div>
    </div>
  );
}

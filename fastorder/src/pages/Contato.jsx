export default function Contato() {
  return (
    <main id="main-form">
      <div style={{ padding: "20px" }}>
        <h1>Contato</h1>

        <form>
          <input type="text" placeholder="Nome" />
          <br />
          <br />
          <input type="email" placeholder="Email" />
          <br />
          <br />
          <textarea placeholder="Mensagem"></textarea>
          <br />
          <br />
          <button type="submit">Enviar</button>
        </form>

        <h3>Redes sociais</h3>
        <p>Instagram | WhatsApp | Email</p>
      </div>
    </main>
  );
}

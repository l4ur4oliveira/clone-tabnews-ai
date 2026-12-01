import ConfettiEffect from "./confetti-effect";

export default function Home() {
  return (
    <main>
      <ConfettiEffect />
      <p className="eyebrow">Em Construção</p>
      <h1>Estamos preparando novidades</h1>
      <p className="descricao">
        Este projeto faz parte do curso.dev IA e consiste na reconstrução do
        TabNews utilizando agentes de IA em todo o processo de desenvolvimento.
      </p>
      <a className="link-curso" href="https://curso.dev/" target="_blank" rel="noreferrer">
        Acesse o site oficial do curso.dev
      </a>
    </main>
  );
}

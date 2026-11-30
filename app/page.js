"use client";

import { useState } from "react";

const opcoes = [
  "Grey's Anatomy (Disney)", "Fleabag (Prime)", "Them (Prime)",
  "Stranger Things (Netflix)", "Disclaimer (Prime)", "Deadpool 2 (Disney)",
  "Silo (Prime)", "Adolescência (Netflix)", "The White Lotus (HBO)",
  "The Last of Us (HBO)", "Missão Impossível (Prime)", "Guerra Civil (Netflix)",
  "Tempo de Guerra (Prime)", "A Hora do Mal (HBO)",
  "Extermínio: A Evolução (HBO)", "Pecadores (HBO)", "All Her Fault (Prime)",
  "The Bear (Disney)",
];

export default function Home() {
  const [escolha, setEscolha] = useState("");

  return (
    <main>
      <p className="eyebrow">Noite de sofá</p>
      <h1>Sem ideia do que assistir?</h1>
      <button onClick={() => setEscolha(opcoes[Math.floor(Math.random() * opcoes.length)])}>
        Escolha para mim
      </button>
      <p className="resultado" aria-live="polite" aria-atomic="true">{escolha}</p>
    </main>
  );
}

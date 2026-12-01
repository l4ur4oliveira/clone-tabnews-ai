"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiEffect() {
  const [dimensoes, setDimensoes] = useState({ width: 0, height: 0 });
  const [confeteAtivo, setConfeteAtivo] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizarDimensoes = () => {
      setDimensoes({ width: window.innerWidth, height: window.innerHeight });
    };

    atualizarDimensoes();
    setConfeteAtivo(true);
    window.addEventListener("resize", atualizarDimensoes);
    const temporizador = window.setTimeout(() => setConfeteAtivo(false), 6000);

    return () => {
      window.removeEventListener("resize", atualizarDimensoes);
      window.clearTimeout(temporizador);
    };
  }, []);

  if (!confeteAtivo || dimensoes.width === 0) return null;

  return (
    <Confetti
      width={dimensoes.width}
      height={dimensoes.height}
      numberOfPieces={160}
      recycle={false}
      aria-hidden="true"
    />
  );
}

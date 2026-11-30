import "./globals.css";

export const metadata = {
  title: "O que vamos assistir?",
  description: "Escolha aleatória de um filme ou série para assistir.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

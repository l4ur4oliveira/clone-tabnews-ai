import "./globals.css";

export const metadata = {
  title: "Em Construção | TabNews",
  description: "Projeto de reconstrução do TabNews com agentes de IA.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

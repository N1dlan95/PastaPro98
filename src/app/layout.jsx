import '@/styles/win98.css';

export const metadata = {
  title: 'PastaPro98 — Gerenciamento de Projetos e Tarefas',
  description:
    'Plataforma colaborativa de gerenciamento de projetos, equipes e tarefas com interface clássica Windows 98 / IDE.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <section className="win-outset" style={{ width: '100%', maxWidth: '520px' }}>
        <header
          style={{
            background: 'var(--win-title-active)',
            color: 'var(--win-selection-text)',
            padding: '4px 8px',
            fontWeight: 700,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>PastaPro98 — Inicialização do Sistema</span>
          <span className="win-mono">[v0.1]</span>
        </header>

        <div style={{ padding: '16px' }}>
          <p style={{ marginTop: 0 }}>
            <strong>Ambiente base carregado com sucesso.</strong>
          </p>
          <p>
            Caminho atual:{' '}
            <code className="win-mono">C:\PastaPro98\Meu Computador\</code>
          </p>
          <div className="win-inset" style={{ padding: '10px', marginTop: '12px' }}>
            <p style={{ margin: '0 0 6px 0', fontWeight: 700 }}>
              Próximos módulos da equipe:
            </p>
            <ul style={{ margin: 0, paddingLeft: '18px' }}>
              <li>Módulo 1: Autenticação (JWT) e Dashboard Home</li>
              <li>Módulos 2 e 3: Design System 98, Projetos e Participantes.sys</li>
              <li>Módulo 4: Tarefas (.tsk), Responsáveis N:N e Kanban</li>
              <li>Módulos 5 e 6: Comentários, Histórico e Relatorios.exe</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

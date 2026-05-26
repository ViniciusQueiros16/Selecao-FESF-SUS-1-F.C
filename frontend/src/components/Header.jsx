import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand">
          <span style={{ fontSize: '1.8rem' }}>🏥</span>
          <div>
            <div>Seleção FESF-SUS</div>
            <div style={{ fontSize: '0.8rem', fontWeight: 400, opacity: 0.9 }}>
              Desafio Técnico Full Stack
            </div>
          </div>
        </div>
        <nav>
          <a 
            href="https://github.com/ViniciusQueiros16" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: 'white' }}
          >
            GitHub do Candidato
          </a>
        </nav>
      </div>
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface Props {
  estilo?: CSSProperties;
  confirmar?: boolean;
  redirecionarPara?: string;
}

export default function LogoutButton({ estilo, confirmar = true, redirecionarPara = '/login' }: Props) {
  const { logout } = useAuth();
  const [aberto, setAberto] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (aberto) dialogRef.current?.showModal();
  }, [aberto]);

  const sair = () => {
    logout();
    window.location.href = redirecionarPara;
  };

  return (
    <>
      <button type="button" onClick={() => confirmar ? setAberto(true) : sair()} className="logout-action" style={estilo}>
        Sair
      </button>
      {aberto && (
        <dialog ref={dialogRef} className="dash-modal dash-logout-modal" aria-labelledby="logout-title" aria-describedby="logout-desc" onCancel={() => setAberto(false)}>
          <div className="dash-logout-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" />
              <path d="M14 7l5 5-5 5M19 12H9" />
            </svg>
          </div>
          <h2 id="logout-title" className="dash-modal-title">Deseja realmente sair?</h2>
          <p id="logout-desc" className="dash-modal-desc">Você precisará entrar novamente para acessar sua conta.</p>
          <div className="dash-modal-actions">
            <button type="button" className="dash-btn dash-btn-ghost" onClick={() => setAberto(false)} autoFocus>Cancelar</button>
            <button type="button" className="dash-btn dash-btn-primary" onClick={sair}>Sim, sair</button>
          </div>
        </dialog>
      )}
    </>
  );
}

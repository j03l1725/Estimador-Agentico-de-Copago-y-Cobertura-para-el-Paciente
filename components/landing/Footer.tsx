export function Footer() {
  return (
    <footer className="footer">
      <div className="container-l">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <span className="nav-logo-dot" />
              <span>Copago</span>
            </div>
            <p className="blurb">
              Estimador conversacional de copago y cobertura. Construido para
              devolverte la certeza del número antes de salir de casa.
            </p>
          </div>
          <div className="footer-col">
            <h4>Producto</h4>
            <ul>
              <li>
                <a href="#top">Inicio</a>
              </li>
              <li>
                <a href="#metodo">Método</a>
              </li>
              <li>
                <a href="#planes">Planes</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Transparencia</h4>
            <ul>
              <li>
                <a href="#">Datos ilustrativos</a>
              </li>
              <li>
                <a href="#">Limitaciones</a>
              </li>
              <li>
                <a href="#">MIT License</a>
              </li>
              <li>
                <a href="#">Repositorio GitHub</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Construido con</h4>
            <ul>
              <li>Llama 3.3 70B · Meta</li>
              <li>Groq Cloud · inferencia gratuita</li>
              <li>Código MIT, abierto</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 · Datos de hospitales y planes con fines demostrativos. No
          constituye consejo médico ni asesoría aseguradora vinculante.
          Originado en el hackIAthon Viamatica, Quito 2026.
        </div>
      </div>
    </footer>
  );
}

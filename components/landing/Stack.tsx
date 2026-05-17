import { ChapterMark } from "./primitives";

export function Stack() {
  return (
    <section className="colofon" id="tecnologia" aria-label="Colofón técnico">
      <div className="container-l">
        <div className="colofon-inner">
          <ChapterMark glyph="§ v" title="El colofón" centered />
          <p className="colofon-text">
            Esta edición razona con <span className="sc">Llama 3.3 70B</span>,
            un modelo de lenguaje <em>abierto</em> publicado por{" "}
            <span className="sc">Meta</span> y servido en{" "}
            <span className="sc">Groq Cloud</span>. No hay un modelo propietario
            opaco entre tú y tu copago: cualquier persona puede leer, auditar y
            replicar el código bajo licencia <span className="sc">MIT</span>.{" "}
            <em>
              Una pequeña demostración de que se puede construir software útil
              encima de IA abierta.
            </em>
          </p>
          <div className="colofon-mark" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

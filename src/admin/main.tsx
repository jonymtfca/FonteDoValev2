import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter/opsz.css";
import "./admin.css";
import { Admin } from "./Admin";

/** Se algo falhar, mostra uma mensagem em vez de uma página em branco. */
class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main className="ad-login">
        <div className="ad-crash">
          <h1>Algo correu mal</h1>
          <p>Se o browser estiver a traduzir a página, desliga a tradução. Depois recarrega a página.</p>
          <p className="ad-small">Erro: {this.state.error.message}</p>
          <button className="ad-btn ad-primary" onClick={() => location.reload()}>Recarregar</button>
        </div>
      </main>
    );
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Boundary>
      <Admin />
    </Boundary>
  </StrictMode>,
);

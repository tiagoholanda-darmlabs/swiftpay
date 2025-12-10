import React from "react";
import "../../assets/css/global.css";
import { Button } from "reactstrap";

export default function NotFound() {
    return (
        <main className="notfound-root" role="main" aria-labelledby="notfound-title">
            <div className="notfound-card">
                <h1 id="notfound-title" className="notfound-code">404</h1>
                <p className="notfound-msg">
                    Página não encontrada
                </p>
                <p className="notfound-desc">
                    Desculpe — a página que você procura não existe ou foi movida.
                </p>

                <div className="notfound-actions">
                    <a href="/" aria-label="Voltar para a página inicial">
                        <Button type="submit" className="bt-notfound">
                            Ir para login
                        </Button>
                    </a>
                    <a href="#" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); window.history.back(); }} aria-label="Voltar à página anterior">
                        Voltar
                    </a>
                </div>
            </div>
        </main>
    );
}

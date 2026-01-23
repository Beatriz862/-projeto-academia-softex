import { Flame, Zap, Trophy, User, Menu, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../style/Gameficacao.css";
import MenuInferior from "../components/FooterAluno";

export default function Gameficacao() {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);

  const diasComparecidos = 16;
  const metaDias = 22;

  return (
    <div className="GameContainer">
      {/* HEADER */}
      <header className="GameHeader">
        <div className="HeaderUser">
          <User size={22} />
          <span>Olá, Jorge</span>
        </div>

        {/* ÍCONE MENU */}
        <button
          className="HeaderMenuButton"
          onClick={() => setMenuAberto(true)}
        >
          <Menu size={22} />
        </button>
      </header>

      {/* MENU LATERAL (IGUAL AO DAS OUTRAS PÁGINAS) */}
      {menuAberto && (
        <div className="MenuOverlay" onClick={() => setMenuAberto(false)}>
          <div
            className="MenuLateral"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="BtnSair"
              onClick={() => navigate("/login")}
            >
              <LogOut size={18} />
              Sair
            </button>
          </div>
        </div>
      )}

      <h2 className="GameTitulo">Gameficação</h2>

      {/* CARDS */}
      <div className="GameCards">
        <div className="GameCard">
          <Zap size={26} />
          <strong>0</strong>
          <span>Raios</span>
        </div>

        <div className="GameCard">
          <Flame size={26} />
          <strong>0</strong>
          <span>Fogos</span>
        </div>

        <div className="GameCard">
          <Trophy size={26} />
          <strong>0</strong>
          <span>Troféus</span>
        </div>
      </div>

      {/* FREQUÊNCIA */}
      <section className="Box">
        <h3>Frequência • {diasComparecidos}/{metaDias} dias</h3>

        <div className="CartelaDias">
          {Array.from({ length: metaDias }).map((_, i) => (
            <div
              key={i}
              className={`Dia ${i < diasComparecidos ? "ativo" : ""}`}
            />
          ))}
        </div>

        <p className="Legenda">
          Complete <strong>22 dias</strong> sem faltar para ganhar ⚡ 1 Raio
        </p>
      </section>

      {/* GRÁFICO */}
      <section className="Box Azul">
        <h3>Frequência da Semana</h3>

        <div className="GraficoColuna">
          {["S", "T", "Q", "Q", "S", "S", "D"].map((dia, i) => (
            <div key={i} className="ColunaItem">
              <div
                className={`Coluna ${
                  [0, 1, 3, 4, 6].includes(i) ? "ativa" : ""
                }`}
              />
              <span>{dia}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER (SEM ALTERAÇÃO) */}
      <MenuInferior />
    </div>
  );
}

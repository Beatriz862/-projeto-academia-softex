import {
  ClipboardList,
  Layers,
  Trophy,
  User,
  Menu,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import CircularChart from "../components/CircularChart";
import FooterAluno from "../components/FooterAluno";
import "../style/DashboardAluno.css";

export default function DashboardAluno() {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);

  function sair() {
    navigate("/login");
  }

  return (
    <div className="TelaDashboard">
      {/* ===== HEADER ===== */}
      <header className="HeaderDashboard">
        <div className="HeaderUsuario">
          <User size={26} />
          <span>Olá, Jóge</span>
        </div>

        <button
          className="HeaderMenuButton"
          onClick={() => setMenuAberto(true)}
          aria-label="Abrir menu"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* ===== MENU LATERAL ===== */}
      {menuAberto && (
        <div
          className="MenuOverlay"
          onClick={() => setMenuAberto(false)}
        >
          <div
            className="MenuLateral"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="BtnSair" onClick={sair}>
              <LogOut size={18} />
              Sair
            </button>
          </div>
        </div>
      )}

      {/* ===== TÍTULO ===== */}
      <h2 className="TituloDashboard">Página Inicial</h2>

      {/* ===== CONTEÚDO ===== */}
      <main className="ConteudoDashboard">
        <div className="GraficoContainer">
          <CircularChart value={65} />
        </div>

        <div className="BotoesDashboard">
          <button
            className="BotaoDashboard"
            onClick={() => navigate("/LstTreinoAluno")}
          >
            <ClipboardList size={22} />
            Lista de Exercícios
          </button>

          <button
            className="BotaoDashboard"
            onClick={() => navigate("/AvaliacacaoFisicaAluno")}
          >
            <Layers size={22} />
            Histórico do Aluno
          </button>

          <button
            className="BotaoDashboard"
            onClick={() => navigate("/Gameficacao")}
          >
            <Trophy size={22} />
            Ranking
          </button>
        </div>
      </main>

      <FooterAluno />
    </div>
  );
}

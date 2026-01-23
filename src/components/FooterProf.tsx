import { useNavigate } from "react-router-dom";
import "../style/FooterAluno.css";
import {
  BarChart3,
  ClipboardList,
  Layers,
  Trophy,
  User,
} from "lucide-react";

export default function FooterProf() {
  const navigate = useNavigate();

  return (
    <footer className="FooterDashboard">
      <button onClick={() => navigate("/tipos-de-treino")}>
        <ClipboardList />
        <span>Tipos de Treino</span>
      </button>

      <button onClick={() => navigate("/AvaliacaoFisicaProf")}>
        <Layers />
        <span>Avaliação Física</span>
      </button>

      <button
        className="ativo"
        onClick={() => navigate("/PrescricaoTreino")}
      >
        <BarChart3 />
        <span>Prescrição</span>
      </button>


      <button onClick={() => navigate("/PerfilProf")}>
        <User />
        <span>Perfil</span>
      </button>
    </footer>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, User, LogOut, Pencil } from "lucide-react";
import FooterProf from "../components/FooterProf";
import "../style/AvaliacaoFisicaProf.css";

export default function AvaliacaoFisicaProf() {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);

  const aluno = {
    nome: "Roberto Carlos",
    idade: 30,
    sexo: "Masculino",
    peso: "89 kg",
    altura: "1.87 m",
    objetivo: "Hipertrofia",
    restricoes: "Nenhuma",
    frequencia: "5x por semana",
    historicoLesao: "Joelho direito",
  };

  return (
    <div className="AvaliacaoContainer">
      {/* HEADER */}
      <header className="AvaliacaoHeader">
        <div className="HeaderUser">
          <User size={22} />
          <span>Olá, Professor</span>
        </div>

        <Menu
          size={26}
          onClick={() => setMenuAberto(!menuAberto)}
          className="MenuIcon"
        />
      </header>

      {/* MENU LATERAL */}
      {menuAberto && (
        <div className="MenuLateral">
          <button onClick={() => navigate("/login")}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
      )}

      <h2 className="TituloPagina">Avaliação Física do Aluno</h2>

      {/* CARD – DADOS PESSOAIS */}
      <section className="Card">
        <div className="CardHeader">
          <h3>Dados do Aluno</h3>
          <button className="BtnEditar">
            <Pencil size={16} /> Editar
          </button>
        </div>

        <p><strong>Nome:</strong> {aluno.nome}</p>
        <p><strong>Idade:</strong> {aluno.idade}</p>
        <p><strong>Sexo:</strong> {aluno.sexo}</p>
        <p><strong>Peso:</strong> {aluno.peso}</p>
        <p><strong>Altura:</strong> {aluno.altura}</p>
      </section>

      {/* CARD – CONTROLE DO PROFESSOR */}
      <section className="Card">
        <div className="CardHeader">
          <h3>Controle de Treino</h3>
          <button className="BtnEditar">
            <Pencil size={16} /> Editar
          </button>
        </div>

        <p><strong>Objetivo:</strong> {aluno.objetivo}</p>
        <p><strong>Frequência:</strong> {aluno.frequencia}</p>
        <p><strong>Restrições Médicas:</strong> {aluno.restricoes}</p>
        <p><strong>Histórico de Lesões:</strong> {aluno.historicoLesao}</p>
      </section>

      <FooterProf />
    </div>
  );
}

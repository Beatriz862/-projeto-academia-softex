import { useState } from "react";
import { User, Camera, LogOut, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../style/PerfilProf.css";
import MenuInferior from "../components/FooterProf";

export default function PerfilProfessor() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("Caio Ferreira Santos");
  const [idade, setIdade] = useState(30);
  const [musculacao, setMusculacao] = useState(0);
  const [aulas, setAulas] = useState(30);

  // 📅 CALENDÁRIO
  const diasNoMes = 30;
  const [diasMarcados, setDiasMarcados] = useState<number[]>([]);

  function toggleDia(dia: number) {
    setDiasMarcados((prev) =>
      prev.includes(dia)
        ? prev.filter((d) => d !== dia)
        : [...prev, dia]
    );
  }

  return (
    <div className="PerfilContainer">
      {/* CABEÇALHO */}
      <header className="PerfilHeader">
        <User size={22} />
        <span>Meu Perfil</span>
      </header>

      {/* FOTO */}
      <div className="FotoBox">
        <div className="FotoPerfil">
          <User size={46} />
        </div>

        <label className="BtnFoto">
          <Camera size={16} />
          Alterar foto
          <input type="file" hidden />
        </label>
      </div>

      {/* DADOS */}
      <section className="BoxPerfil">
        <h3>Informações Pessoais</h3>

        <div className="Campo">
          <label>Nome</label>
          <input value={nome} onChange={(e) => setNome(e.target.value)} />
        </div>

        <div className="Linha">
          <div className="Campo">
            <label>Idade</label>
            <input
              type="number"
              value={idade}
              onChange={(e) => setIdade(Number(e.target.value))}
            />
          </div>

          <div className="Campo">
            <label>Musculação</label>
            <input
              type="number"
              value={musculacao}
              onChange={(e) => setMusculacao(Number(e.target.value))}
            />
          </div>

          <div className="Campo">
            <label>Aulas</label>
            <input
              type="number"
              value={aulas}
              onChange={(e) => setAulas(Number(e.target.value))}
            />
          </div>
        </div>
      </section>

      {/* 📅 CALENDÁRIO */}
      <section className="BoxPerfil">
        <h3 className="TituloCalendario">
          <Calendar size={18} /> Calendário de Aulas
        </h3>

        <p className="LegendaCalendario">
          Toque nos dias para marcar aulas de musculação
        </p>

        <div className="Calendario">
          {Array.from({ length: diasNoMes }).map((_, index) => {
            const dia = index + 1;
            const marcado = diasMarcados.includes(dia);

            return (
              <div
                key={dia}
                className={`DiaCalendario ${marcado ? "marcado" : ""}`}
                onClick={() => toggleDia(dia)}
              >
                {dia}
              </div>
            );
          })}
        </div>
      </section>

      {/* SAIR */}
      <button className="BtnSairPerfil" onClick={() => navigate("/login")}>
        <LogOut size={18} />
        Sair
      </button>

      <MenuInferior />
    </div>
  );
}

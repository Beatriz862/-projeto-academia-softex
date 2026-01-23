import { useParams } from "react-router-dom";
import "../style/Exercicios.css";
import FooterAluno from "../components/FooterAluno";

type RouteParams = {
  treinoId?: string;
};

export default function ExerciciosProf() {
  const { treinoId } = useParams<RouteParams>();

  const exercicios = [
    { id: 1, nome: "Supino reto" },
    { id: 2, nome: "Fly machine" },
    { id: 3, nome: "Tríceps francês" },
  ];

  return (
    <div>
      <h1>Exercícios do treino {treinoId}</h1>

      {exercicios.map((e) => (
        <div key={e.id}>
          <p>{e.nome}</p>
          <button>Adicionar</button>
          <button>Editar</button>
        </div>
      ))}

      {/* RODAPÉ */}
      <FooterAluno />
    </div>
  );
}

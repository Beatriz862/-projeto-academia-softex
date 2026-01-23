import { useEffect, useState } from "react";
import "../style/HistoricoAluno.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { Menu, User } from "lucide-react";
import FooterAluno from "../components/FooterAluno";

type DiaSemana =
  | "domingo"
  | "segunda"
  | "terça"
  | "quarta"
  | "quinta"
  | "sexta"
  | "sábado";

const mapDias: DiaSemana[] = [
  "domingo",
  "segunda",
  "terça",
  "quarta",
  "quinta",
  "sexta",
  "sábado",
];

export default function HistoricoAluno() {
  const [trainDays, setTrainDays] = useState<Date[]>(() => {
    const saved = localStorage.getItem("trainDays");
    if (!saved) return [];
    return JSON.parse(saved).map((d: string) => new Date(d));
  });

  useEffect(() => {
    localStorage.setItem("trainDays", JSON.stringify(trainDays));
  }, [trainDays]);

  const registerToday = () => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const jaRegistrado = trainDays.some(
      (d) => d.getTime() === hoje.getTime()
    );

    if (!jaRegistrado) {
      setTrainDays((prev) => [...prev, hoje]);
    }
  };

  const weeklyCounts: Record<DiaSemana, number> = {
    domingo: 0,
    segunda: 0,
    terça: 0,
    quarta: 0,
    quinta: 0,
    sexta: 0,
    sábado: 0,
  };

  const now = new Date();
  const firstDayOfWeek = new Date(now);
  firstDayOfWeek.setDate(now.getDate() - now.getDay());
  const lastDayOfWeek = new Date(firstDayOfWeek);
  lastDayOfWeek.setDate(firstDayOfWeek.getDate() + 6);

  trainDays
    .filter((d) => d >= firstDayOfWeek && d <= lastDayOfWeek)
    .forEach((d) => {
      weeklyCounts[mapDias[d.getDay()]]++;
    });

  const chartData = [
    { dia: "Dom", valor: weeklyCounts.domingo },
    { dia: "Seg", valor: weeklyCounts.segunda },
    { dia: "Ter", valor: weeklyCounts.terça },
    { dia: "Qua", valor: weeklyCounts.quarta },
    { dia: "Qui", valor: weeklyCounts.quinta },
    { dia: "Sex", valor: weeklyCounts.sexta },
    { dia: "Sáb", valor: weeklyCounts.sábado },
  ];

  return (
    <div className="HistoricoContainer">
      {/* HEADER */}
      <header className="HistoricoHeader">
        <div className="HeaderUser">
          <User size={22} />
          <span>Olá, Jorge</span>
        </div>
        <Menu size={26} />
      </header>

      <h2 className="HistoricoTitulo">Histórico de Treinos</h2>

      {/* CARD GRÁFICO */}
      <section className="HistoricoCard">
        <div className="CardHeader">Frequência Semanal</div>

        <button className="BtnRegistrar" onClick={registerToday}>
          Registrar treino hoje
        </button>

        <div className="GraficoBox">
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dia" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="valor"
                fill="#a7e800"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* RESUMO */}
      <section className="ResumoCard">
        <div>
          <span>Total de treinos</span>
          <strong>{trainDays.length}</strong>
        </div>

        <div>
          <span>🔥 Frequência registrada</span>
          <strong>{trainDays.length}</strong>
        </div>
      </section>

      <FooterAluno />
    </div>
  );
}

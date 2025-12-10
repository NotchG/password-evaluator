import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface PasswordMetrics {
  dictionary_score: number;
  rule_score: number;
  entropy_score: number;
  hybrid_score: number;
}

interface StrengthRadarChartProps {
  metrics: PasswordMetrics;
}

export default function StrengthRadarChart({ metrics }: StrengthRadarChartProps) {
  const data = {
    labels: ["Dictionary", "Rules", "Entropy", "Hybrid"],
    datasets: [
      {
        label: "Security Scores",
        data: [
          metrics.dictionary_score / 100,
          metrics.rule_score / 100,
          metrics.entropy_score / 100,
          metrics.hybrid_score / 100,
        ],
        backgroundColor: "rgba(0, 229, 255, 0.2)",
        borderColor: "rgba(0, 229, 255, 1)",
        borderWidth: 2,
        pointBackgroundColor: "rgba(0, 229, 255, 1)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgba(0, 229, 255, 1)",
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options: ChartOptions<"radar"> = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      r: {
        beginAtZero: true,
        max: 1,
        ticks: {
          stepSize: 0.2,
          color: "rgba(210, 210, 210, 0.8)",
          backdropColor: "transparent",
          font: {
            size: 12,
          },
        },
        grid: {
          color: "rgba(100, 100, 100, 0.3)",
        },
        angleLines: {
          color: "rgba(100, 100, 100, 0.3)",
        },
        pointLabels: {
          color: "rgba(210, 210, 210, 1)",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(20, 20, 40, 0.95)",
        titleColor: "rgba(0, 229, 255, 1)",
        bodyColor: "rgba(210, 210, 210, 1)",
        borderColor: "rgba(0, 229, 255, 0.5)",
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          label: (context) => {
            return `Score: ${context.parsed.r.toFixed(3)}`;
          },
        },
      },
    },
  };

  return <Radar data={data} options={options} />;
};

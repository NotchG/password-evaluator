import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface MetricCardProps {
  title: string;
  value: number;
  description: string;
  color: "primary" | "secondary" | "accent" | "success";
}

export default function MetricCard({ title, value, description, color }: MetricCardProps) {
  const percentage = Math.round(value * 100);
  
  const getColorClasses = () => {
    switch (color) {
      case "primary":
        return "text-primary border-primary/20 shadow-glow-primary";
      case "secondary":
        return "text-secondary border-secondary/20 shadow-glow-secondary";
      case "accent":
        return "text-accent border-accent/20";
      case "success":
        return "text-success border-success/20 shadow-glow-success";
      default:
        return "text-primary";
    }
  };

  return (
    <Card className={`p-6 bg-card/50 backdrop-blur-sm transition-all hover:scale-105 ${getColorClasses()}`}>
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
          <div className={`text-3xl font-bold ${getColorClasses()}`}>
            {value.toFixed(3)}
          </div>
        </div>
      </div>
    </Card>
  );
};

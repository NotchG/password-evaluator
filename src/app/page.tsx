"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Clock, CheckCircle2, XCircle } from "lucide-react";
import StrengthRadarChart from "@/components/StrengthRadarChart";
import MetricCard from "@/components/MetricCard";

interface PasswordMetrics {
  dictionary_score: number;
  rule_score: number;
  entropy_score: number;
  hybrid_score: number;
  fos_check: boolean;
  usability_score: number;
  usability_rating: string;
  computation_cost_ms: number;
  total_time_ms: number;
}

const simulatePasswordAnalysis = async (password: string): Promise<PasswordMetrics> => {
  try {
    const response = await fetch('http://localhost:8000/evaluate-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password: password }),
    });

    if (!response.ok) {
      throw new Error('Failed to evaluate password');
    }

    const data = await response.json();
    
    return {
      dictionary_score: data.dictionary_score,
      rule_score: data.rule_score,
      entropy_score: data.entropy_score,
      hybrid_score: data.hybrid_score,
      fos_check: data.fos_check,
      usability_score: data.usability_score,
      usability_rating: data.usability_rating,
      computation_cost_ms: data.total_time_ms,
      total_time_ms: data.total_time_ms,
    };
  } catch (error) {
    console.error('Error evaluating password:', error);
    // Return default values on error
    return {
      dictionary_score: 0,
      rule_score: 0,
      entropy_score: 0,
      hybrid_score: 0,
      fos_check: false,
      usability_score: 0,
      usability_rating: "Error",
      computation_cost_ms: 0,
      total_time_ms: 0,
    };
  }
};

export default function Home() {
  const [password, setPassword] = useState("");
  const [metrics, setMetrics] = useState<PasswordMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePasswordSubmit = async () => {
    if (password.length > 0) {
      setIsLoading(true);
      try {
        const analysis = await simulatePasswordAnalysis(password);
        setMetrics(analysis);
      } finally {
        setIsLoading(false);
      }
    } else {
      setMetrics(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handlePasswordSubmit();
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case "Strong": return "bg-gradient-strong";
      case "Medium": return "bg-warning";
      case "Weak": return "bg-gradient-weak";
      default: return "bg-muted";
    }
  };

  const getRatingBadgeVariant = (rating: string) => {
    switch (rating) {
      case "Strong": return "default";
      case "Medium": return "secondary";
      case "Weak": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-primary animate-pulse" />
            <h1 className="text-5xl font-bold bg-gradient-cyber bg-clip-text text-white">
              SecurePass Analyzer
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Advanced password strength evaluation with real-time metrics and comprehensive security analysis
          </p>
        </div>

        {/* Password Input */}
        <Card className="p-8 border-primary/20 bg-card/50 backdrop-blur-sm shadow-glow-primary">
          <div className="space-y-4">
            <label className="text-sm font-medium flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              Enter Password to Analyze (Press Enter)
            </label>
            <Input
              type="password"
              placeholder="Type your password here..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isLoading}
              className="text-lg h-14 bg-input/50 border-primary/30 focus:border-primary focus:shadow-glow-primary transition-all"
            />
            {isLoading && (
              <div className="flex items-center gap-2 text-sm text-primary">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                <span>Analyzing password...</span>
              </div>
            )}
            {metrics && !isLoading && (
              <div className="flex items-center gap-4 pt-2">
                <Badge 
                  //variant={getRatingBadgeVariant(metrics.usability_rating)}
                  className={`text-sm px-4 py-1 ${getRatingColor(metrics.usability_rating)}`}
                >
                  {metrics.usability_rating}
                </Badge>
                <div className="flex items-center gap-2 text-sm">
                  {metrics.fos_check ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      <span className="text-success">Security Standards Met</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-destructive" />
                      <span className="text-destructive">Security Standards Not Met</span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Metrics Display */}
        {metrics && !isLoading && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Radar Chart */}
            <Card className="p-6 border-secondary/20 bg-card/50 backdrop-blur-sm shadow-glow-secondary">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-secondary" />
                Security Scores Overview
              </h2>
              <StrengthRadarChart metrics={metrics} />
            </Card>

            {/* Individual Metrics */}
            <div className="space-y-4">
              <MetricCard
                title="Dictionary Score"
                value={metrics.dictionary_score}
                description="Resistance to dictionary attacks"
                color="primary"
              />
              <MetricCard
                title="Rule Score"
                value={metrics.rule_score}
                description="Compliance with password rules"
                color="secondary"
              />
              <MetricCard
                title="Entropy Score"
                value={metrics.entropy_score}
                description="Password randomness measure"
                color="accent"
              />
              <MetricCard
                title="Hybrid Score"
                value={metrics.hybrid_score}
                description="Overall security rating"
                color="success"
              />
              <MetricCard
                title="Usability Score"
                value={metrics.usability_score}
                description="Overall usability"
                color="success"
              />
            </div>
          </div>
        )}

        {/* Additional Info */}
        {metrics && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 border-muted bg-card/30 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Computation Time</p>
                  <p className="text-2xl font-bold">{metrics.computation_cost_ms.toFixed(2)} ms</p>
                </div>
              </div>
            </Card>
            <Card className="p-6 border-muted bg-card/30 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Analysis Time</p>
                  <p className="text-2xl font-bold">{metrics.total_time_ms.toFixed(2)} ms</p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

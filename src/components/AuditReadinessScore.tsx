import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ComplianceShield3D from "./ComplianceShield3D";

interface AuditReadinessScoreProps {
  score: number;
  framework: string;
}

const AuditReadinessScore = ({ score, framework }: AuditReadinessScoreProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const circumference = 2 * Math.PI * 88;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        if (current >= score) {
          setAnimatedScore(score);
          clearInterval(interval);
        } else {
          setAnimatedScore(current);
        }
      }, 15);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, [score]);

  const getScoreColor = () => {
    if (animatedScore >= 80) return "text-success";
    if (animatedScore >= 50) return "text-primary";
    return "text-warning";
  };

  const getStrokeColor = () => {
    if (animatedScore >= 80) return "url(#successGradient)";
    if (animatedScore >= 50) return "url(#primaryGradient)";
    return "url(#warningGradient)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center"
    >
      {/* 3D Shield above */}
      <ComplianceShield3D score={score} />

      {/* Score ring */}
      <div className="relative w-44 h-44 -mt-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(224 76% 40%)" />
              <stop offset="100%" stopColor="hsl(224 76% 60%)" />
            </linearGradient>
            <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(160 84% 35%)" />
              <stop offset="100%" stopColor="hsl(160 70% 50%)" />
            </linearGradient>
            <linearGradient id="warningGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(38 92% 45%)" />
              <stop offset="100%" stopColor="hsl(38 92% 55%)" />
            </linearGradient>
          </defs>
          {/* Background track */}
          <circle cx="100" cy="100" r="88" stroke="hsl(var(--muted))" strokeWidth="8" fill="none" />
          {/* Progress */}
          <motion.circle
            cx="100" cy="100" r="88"
            stroke={getStrokeColor()}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 0.3s ease", filter: "drop-shadow(0 0 6px hsl(224 76% 40% / 0.3))" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-extrabold tabular-nums ${getScoreColor()}`}>
            {animatedScore}
          </span>
          <span className="text-[11px] text-muted-foreground font-medium tracking-wide">READINESS</span>
        </div>
      </div>

      <div className="text-center mt-2">
        <p className="text-xs text-muted-foreground">{framework}</p>
      </div>
    </motion.div>
  );
};

export default AuditReadinessScore;

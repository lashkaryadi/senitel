import { motion } from "framer-motion";
import { Shield, CheckCircle2, AlertCircle, Clock, ChevronRight } from "lucide-react";

interface ControlDomain {
  name: string;
  total: number;
  completed: number;
  inProgress: number;
  needsAttention: number;
}

const domains: ControlDomain[] = [
  { name: "Access Control", total: 12, completed: 9, inProgress: 2, needsAttention: 1 },
  { name: "Data Protection", total: 8, completed: 5, inProgress: 2, needsAttention: 1 },
  { name: "Incident Response", total: 6, completed: 6, inProgress: 0, needsAttention: 0 },
  { name: "Change Management", total: 10, completed: 4, inProgress: 3, needsAttention: 3 },
  { name: "Risk Assessment", total: 7, completed: 3, inProgress: 2, needsAttention: 2 },
  { name: "Vendor Management", total: 5, completed: 2, inProgress: 1, needsAttention: 2 },
];

const ControlLibrary = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      className="bg-card rounded-2xl border border-border shadow-elevated card-shine overflow-hidden"
    >
      <div className="flex items-center justify-between p-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Shield className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <h3 className="font-bold text-card-foreground">Control Domains</h3>
        </div>
        <span className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider bg-secondary px-2.5 py-1 rounded-full">
          SOC 2 Type II
        </span>
      </div>
      <div className="divide-y divide-border">
        {domains.map((domain, i) => {
          const pct = Math.round((domain.completed / domain.total) * 100);
          const isComplete = pct === 100;
          return (
            <motion.button
              key={domain.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + 0.06 * i, type: "spring", stiffness: 200 }}
              whileHover={{ backgroundColor: "hsl(var(--secondary) / 0.5)" }}
              className="w-full flex items-center gap-4 px-5 py-4 group text-left transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    {isComplete && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.3 + 0.06 * i }}>
                        <CheckCircle2 className="w-4 h-4 text-success" />
                      </motion.div>
                    )}
                    <span className="text-sm font-semibold text-card-foreground">{domain.name}</span>
                  </div>
                  <span className={`text-xs font-bold tabular-nums ${isComplete ? "text-success" : "text-muted-foreground"}`}>
                    {pct}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      isComplete ? "bg-gradient-success" : pct >= 60 ? "bg-gradient-primary" : "bg-warning"
                    }`}
                  />
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success">
                    <CheckCircle2 className="w-3 h-3" /> {domain.completed}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-info">
                    <Clock className="w-3 h-3" /> {domain.inProgress}
                  </span>
                  {domain.needsAttention > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-warning">
                      <AlertCircle className="w-3 h-3" /> {domain.needsAttention}
                    </span>
                  )}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ControlLibrary;

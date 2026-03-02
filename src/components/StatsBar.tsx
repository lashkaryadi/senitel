import { motion } from "framer-motion";
import { Calendar, Bell, FileCheck, Clock } from "lucide-react";

interface StatsBarProps {
  auditDate: string;
  daysUntilAudit: number;
  openRequests: number;
  evidenceCount: number;
}

const StatsBar = ({ auditDate, daysUntilAudit, openRequests, evidenceCount }: StatsBarProps) => {
  const stats = [
    { label: "Audit Date", value: auditDate, icon: Calendar, color: "text-primary" },
    {
      label: "Days Until Audit",
      value: daysUntilAudit.toString(),
      icon: Clock,
      urgent: daysUntilAudit < 30,
      color: daysUntilAudit < 30 ? "text-warning" : "text-foreground",
    },
    { label: "Open Requests", value: openRequests.toString(), icon: Bell, color: "text-info" },
    { label: "Evidence Items", value: evidenceCount.toString(), icon: FileCheck, color: "text-success" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 15, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.08 * i, type: "spring", stiffness: 200 }}
          whileHover={{ y: -3, scale: 1.02 }}
          className={`bg-card rounded-xl border p-5 shadow-card card-shine transition-shadow hover:shadow-elevated ${
            stat.urgent ? "border-warning/30" : "border-border"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">{stat.label}</p>
            <stat.icon className={`w-4 h-4 ${stat.color} opacity-60`} />
          </div>
          <p className={`text-3xl font-extrabold tabular-nums ${stat.urgent ? "text-warning" : "text-card-foreground"}`}>
            {stat.value}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsBar;

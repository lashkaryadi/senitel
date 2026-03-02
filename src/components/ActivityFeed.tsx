import { motion } from "framer-motion";
import { FileUp, MessageSquare, CheckCircle2, AlertTriangle, Sparkles, Activity } from "lucide-react";

const activities = [
  {
    icon: CheckCircle2,
    iconColor: "text-success",
    iconBg: "bg-success/10",
    title: "Access Control policy approved",
    time: "12 min ago",
    user: "Sarah K.",
  },
  {
    icon: FileUp,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    title: "AWS CloudTrail logs uploaded",
    time: "34 min ago",
    user: "System",
  },
  {
    icon: MessageSquare,
    iconColor: "text-info",
    iconBg: "bg-info/10",
    title: "Auditor requested encryption evidence",
    time: "1 hr ago",
    user: "John D. (Auditor)",
  },
  {
    icon: AlertTriangle,
    iconColor: "text-warning",
    iconBg: "bg-warning/10",
    title: "MFA policy drift detected",
    time: "2 hrs ago",
    user: "Monitoring",
  },
  {
    icon: Sparkles,
    iconColor: "text-accent",
    iconBg: "bg-accent/10",
    title: "AI generated Incident Response plan",
    time: "3 hrs ago",
    user: "ComplianceAI",
  },
];

const ActivityFeed = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      className="bg-card rounded-2xl border border-border shadow-elevated card-shine overflow-hidden"
    >
      <div className="flex items-center gap-2.5 p-5 border-b border-border">
        <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center">
          <Activity className="w-3.5 h-3.5 text-muted-foreground" />
        </div>
        <h3 className="font-bold text-card-foreground">Recent Activity</h3>
      </div>
      <div className="divide-y divide-border">
        {activities.map((activity, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + 0.06 * i }}
            className="flex items-start gap-3 px-5 py-3.5 hover:bg-secondary/30 transition-colors"
          >
            <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${activity.iconBg}`}>
              <activity.icon className={`w-3.5 h-3.5 ${activity.iconColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-card-foreground leading-snug">{activity.title}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[11px] text-muted-foreground font-medium">{activity.user}</span>
                <span className="text-[11px] text-muted-foreground">·</span>
                <span className="text-[11px] text-muted-foreground">{activity.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ActivityFeed;

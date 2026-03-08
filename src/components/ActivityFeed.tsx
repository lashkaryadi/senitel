import { motion } from "framer-motion";
import { FileUp, MessageSquare, CheckCircle2, AlertTriangle, Sparkles, Activity } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";
import { formatDistanceToNow } from "date-fns";

const iconMap: Record<string, any> = {
  control_completed: CheckCircle2,
  evidence_uploaded: FileUp,
  auditor_request: MessageSquare,
  monitoring_alert: AlertTriangle,
  policy_generated: Sparkles,
};

const iconColorMap: Record<string, { color: string; bg: string }> = {
  control_completed: { color: "text-success", bg: "bg-success/10" },
  evidence_uploaded: { color: "text-primary", bg: "bg-primary/10" },
  auditor_request: { color: "text-info", bg: "bg-info/10" },
  monitoring_alert: { color: "text-warning", bg: "bg-warning/10" },
  policy_generated: { color: "text-accent", bg: "bg-accent/10" },
};

const ActivityFeed = () => {
  const { data: activities, isLoading } = useQuery({
    queryKey: ["activities"],
    queryFn: () => api.getRecentActivity(5),
  });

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
        {isLoading ? (
          <div className="p-6 text-center text-sm text-muted-foreground">Loading...</div>
        ) : !activities?.length ? (
          <div className="p-6 text-center text-sm text-muted-foreground">No recent activity</div>
        ) : (
          activities.map((activity: any, i: number) => {
            const IconComponent = iconMap[activity.type] || Activity;
            const colors = iconColorMap[activity.type] || { color: "text-muted-foreground", bg: "bg-muted" };
            const userName = activity.user
              ? `${activity.user.firstName} ${activity.user.lastName[0]}.${activity.user.role === "AUDITOR" ? " (Auditor)" : ""}`
              : activity.type === "evidence_uploaded" ? "System"
              : activity.type === "policy_generated" ? "ComplianceAI"
              : "Monitoring";

            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + 0.06 * i }}
                className="flex items-start gap-3 px-5 py-3.5 hover:bg-secondary/30 transition-colors"
              >
                <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${colors.bg}`}>
                  <IconComponent className={`w-3.5 h-3.5 ${colors.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-card-foreground leading-snug">{activity.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[11px] text-muted-foreground font-medium">{userName}</span>
                    <span className="text-[11px] text-muted-foreground">·</span>
                    <span className="text-[11px] text-muted-foreground">
                      {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default ActivityFeed;

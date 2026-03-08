import { motion } from "framer-motion";
import { Github, Cloud, MessageSquare, Mail, ExternalLink } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api";

const iconMap: Record<string, any> = {
  GITHUB: Github,
  AWS: Cloud,
  SLACK: MessageSquare,
  GOOGLE_WORKSPACE: Mail,
};

const statusConfig = {
  CONNECTED: { dot: "bg-success", label: "Connected", border: "border-success/20" },
  PENDING: { dot: "bg-warning animate-pulse-glow", label: "Pending", border: "border-warning/20" },
  DISCONNECTED: { dot: "bg-muted-foreground", label: "Disconnected", border: "border-border" },
  ERROR: { dot: "bg-destructive", label: "Error", border: "border-destructive/20" },
};

const IntegrationStatus = () => {
  const { data: integrations, isLoading } = useQuery({
    queryKey: ["integrations", "status"],
    queryFn: () => api.getIntegrationStatus(),
  });

  const connectedCount = integrations?.filter((i: any) => i.status === "CONNECTED").length ?? 0;
  const totalCount = integrations?.length ?? 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
      className="bg-card rounded-2xl border border-border shadow-elevated card-shine overflow-hidden"
    >
      <div className="flex items-center justify-between p-5 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center">
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <h3 className="font-bold text-card-foreground">Integrations</h3>
        </div>
        <span className="text-[11px] font-semibold text-success">
          {connectedCount}/{totalCount} active
        </span>
      </div>
      <div className="p-4 grid grid-cols-2 gap-3">
        {isLoading ? (
          <div className="col-span-2 text-center text-sm text-muted-foreground py-4">Loading...</div>
        ) : (
          integrations?.map((integration: any, i: number) => {
            const config = statusConfig[integration.status as keyof typeof statusConfig] || statusConfig.DISCONNECTED;
            const IconComponent = iconMap[integration.provider] || ExternalLink;

            return (
              <motion.button
                key={integration.provider}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.45 + 0.06 * i, type: "spring" }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-3 p-3 rounded-xl border bg-secondary/20 hover:bg-secondary/50 transition-colors ${config.border}`}
              >
                <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                  <IconComponent className="w-4 h-4 text-foreground" />
                </div>
                <div className="min-w-0 text-left">
                  <p className="text-sm font-semibold text-card-foreground truncate">{integration.name}</p>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                    <span className="text-[11px] text-muted-foreground">{config.label}</span>
                  </div>
                </div>
              </motion.button>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default IntegrationStatus;

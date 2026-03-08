import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileUp, MessageSquare, Search, Sparkles, Bell, Command, LogOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import api from "@/services/api";
import AppSidebar from "@/components/AppSidebar";
import AuditReadinessScore from "@/components/AuditReadinessScore";
import ControlLibrary from "@/components/ControlLibrary";
import ActivityFeed from "@/components/ActivityFeed";
import FrameworkSelector from "@/components/FrameworkSelector";
import QuickActionCard from "@/components/QuickActionCard";
import IntegrationStatus from "@/components/IntegrationStatus";
import StatsBar from "@/components/StatsBar";
import Pricing from "@/components/Pricing";
import BackgroundScene3D from "@/components/BackgroundScene3D";

const frameworkMap: Record<string, string> = {
  soc2: "SOC2",
  iso27001: "ISO27001",
  hipaa: "HIPAA",
  gdpr: "GDPR",
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [selectedFramework, setSelectedFramework] = useState("soc2");
  const [currentPage, setCurrentPage] = useState("Dashboard");

  const frameworkLabels: Record<string, string> = {
    soc2: "SOC 2 Type II",
    iso27001: "ISO 27001",
    hipaa: "HIPAA",
    gdpr: "GDPR",
  };

  const { data: dashboardStats } = useQuery({
    queryKey: ["dashboard", "stats", selectedFramework],
    queryFn: () => api.getDashboardStats(frameworkMap[selectedFramework]),
  });

  const { data: unreadCount } = useQuery({
    queryKey: ["notifications", "unread-count"],
    queryFn: () => api.getUnreadCount(),
  });

  const displayName = user ? `${user.firstName} ${user.lastName}` : "User";
  const initials = user ? `${user.firstName[0]}${user.lastName[0]}` : "U";

  return (
    <div className="flex min-h-screen bg-background relative">
      <BackgroundScene3D />
      <AppSidebar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="flex-1 min-w-0 relative z-[1]">
        <header className="sticky top-0 z-10 glass-strong border-b border-border px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-foreground">{currentPage}</h1>
            <p className="text-xs text-muted-foreground">Welcome back, {user?.firstName || "User"}</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-secondary/50 text-xs text-muted-foreground hover:bg-secondary transition-colors">
              <Command className="w-3 h-3" />
              <span>Search...</span>
              <kbd className="ml-4 px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono">K</kbd>
            </button>
            <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
              <Bell className="w-4.5 h-4.5 text-muted-foreground" />
              {(unreadCount?.count ?? 0) > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive"
                />
              )}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center ring-2 ring-primary/20">
                <span className="text-xs font-bold text-primary-foreground">{initials}</span>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {currentPage === "Pricing" ? (
            <motion.div
              key="pricing"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Pricing />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-6 space-y-6 max-w-7xl"
            >
              {/* Hero banner */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-hero rounded-2xl p-6 border border-primary/10"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-foreground mb-1">
                      Your compliance journey
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Track progress, collect evidence, and get audit-ready faster with AI.
                    </p>
                  </div>
                  <FrameworkSelector selected={selectedFramework} onSelect={setSelectedFramework} />
                </div>
              </motion.div>

              {/* Stats */}
              <StatsBar
                auditDate={
                  dashboardStats?.auditDate
                    ? new Date(dashboardStats.auditDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Not set"
                }
                daysUntilAudit={dashboardStats?.daysUntilAudit ?? 0}
                openRequests={dashboardStats?.openRequests ?? 0}
                evidenceCount={dashboardStats?.evidenceCount ?? 0}
              />

              {/* Main grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-card rounded-2xl border border-border shadow-elevated p-5 card-shine"
                  >
                    <AuditReadinessScore
                      score={dashboardStats?.readinessScore ?? 0}
                      framework={frameworkLabels[selectedFramework]}
                    />
                  </motion.div>

                  <div className="grid grid-cols-2 gap-3">
                    <QuickActionCard
                      icon={FileUp}
                      title="Upload Evidence"
                      description="Add files to controls"
                      variant="primary"
                      delay={0.3}
                    />
                    <QuickActionCard
                      icon={MessageSquare}
                      title="Message Auditor"
                      description="Send a quick message"
                      delay={0.35}
                    />
                    <QuickActionCard
                      icon={Search}
                      title="Gap Analysis"
                      description="Find missing controls"
                      variant="default"
                      delay={0.4}
                    />
                    <QuickActionCard
                      icon={Sparkles}
                      title="AI Policies"
                      description="Generate documents"
                      variant="success"
                      delay={0.45}
                    />
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <ControlLibrary
                    framework={frameworkMap[selectedFramework]}
                    frameworkLabel={frameworkLabels[selectedFramework]}
                  />
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <ActivityFeed />
                  <IntegrationStatus />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;

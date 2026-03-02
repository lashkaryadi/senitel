import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface QuickActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: "primary" | "success" | "default";
  delay?: number;
}

const QuickActionCard = ({
  icon: Icon,
  title,
  description,
  variant = "default",
  delay = 0,
}: QuickActionCardProps) => {
  const variantStyles = {
    primary: "border-primary/20 hover:border-primary/40 hover:shadow-glow-primary",
    success: "border-success/20 hover:border-success/40 hover:shadow-glow-success",
    default: "border-border hover:border-primary/20 hover:shadow-elevated",
  };

  const iconStyles = {
    primary: "bg-gradient-primary text-primary-foreground",
    success: "bg-gradient-success text-success-foreground",
    default: "bg-muted text-muted-foreground",
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`bg-card rounded-xl border p-4 text-left transition-all shadow-card card-shine group ${variantStyles[variant]}`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${iconStyles[variant]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h4 className="text-sm font-bold text-card-foreground mb-0.5">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </motion.button>
  );
};

export default QuickActionCard;

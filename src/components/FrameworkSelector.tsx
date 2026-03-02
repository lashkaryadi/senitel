import { motion } from "framer-motion";
import { Check } from "lucide-react";

const frameworks = [
  { id: "soc2", label: "SOC 2 Type II", active: true },
  { id: "iso27001", label: "ISO 27001", active: false },
  { id: "hipaa", label: "HIPAA", active: false },
  { id: "gdpr", label: "GDPR", active: false },
];

interface FrameworkSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

const FrameworkSelector = ({ selected, onSelect }: FrameworkSelectorProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {frameworks.map((fw) => {
        const isSelected = selected === fw.id;
        return (
          <motion.button
            key={fw.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(fw.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              isSelected
                ? "bg-primary text-primary-foreground border-primary shadow-glow-primary"
                : "bg-card text-card-foreground border-border hover:border-primary/30"
            }`}
          >
            {isSelected && <Check className="w-3.5 h-3.5" />}
            {fw.label}
          </motion.button>
        );
      })}
    </div>
  );
};

export default FrameworkSelector;

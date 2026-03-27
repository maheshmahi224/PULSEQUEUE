import { motion } from "framer-motion";

interface LoaderProps {
  text?: string;
  size?: "sm" | "md" | "lg";
}

const dots = [0, 1, 2];

const Loader = ({ text = "Loading…", size = "md" }: LoaderProps) => {
  const dotSize = size === "sm" ? "w-1.5 h-1.5" : size === "lg" ? "w-3 h-3" : "w-2 h-2";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <div className="flex items-center gap-1.5">
        {dots.map((i) => (
          <motion.span
            key={i}
            className={`${dotSize} rounded-full gradient-bg`}
            animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
      {text && <p className="text-xs text-muted-foreground">{text}</p>}
    </div>
  );
};

export default Loader;

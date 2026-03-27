import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  /** Optional max-width tailwind class, e.g. "max-w-lg" */
  size?: string;
}

const Modal = ({ open, onClose, title, children, size = "max-w-lg" }: ModalProps) => (
  <AnimatePresence>
    {open && (
      <>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50"
        />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          className={`fixed z-50 inset-x-0 top-[10vh] mx-auto w-[90vw] ${size} glass-card p-6`}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            {title && <h2 className="font-semibold text-foreground text-base">{title}</h2>}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="ml-auto w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </motion.button>
          </div>

          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default Modal;

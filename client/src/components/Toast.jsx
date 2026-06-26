import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoCheckmarkCircle, IoWarning, IoAlertCircle, IoInformationCircle, IoClose } from 'react-icons/io5';

const Toast = ({ message, type = 'info', visible, onClose }) => {
  const icons = {
    success: <IoCheckmarkCircle className="w-5 h-5 text-emerald-500" />,
    warning: <IoWarning className="w-5 h-5 text-amber-500" />,
    danger: <IoAlertCircle className="w-5 h-5 text-red-500" />,
    info: <IoInformationCircle className="w-5 h-5 text-mentor-accent" />
  };

  const borders = {
    success: 'border-emerald-500/20',
    warning: 'border-amber-500/20',
    danger: 'border-red-500/20',
    info: 'border-mentor-accent/20'
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className={`fixed bottom-6 right-6 z-50 flex items-center p-4 rounded-mentor glass border ${borders[type]} shadow-2xl max-w-sm`}
        >
          <div className="flex-shrink-0 mr-3">
            {icons[type]}
          </div>
          <div className="flex-1 text-sm font-medium text-mentor-text">
            {message}
          </div>
          {onClose && (
            <button 
              onClick={onClose}
              className="ml-4 flex-shrink-0 p-1 text-mentor-text-secondary hover:text-white rounded-full hover:bg-white/5 transition-colors"
            >
              <IoClose className="w-4 h-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;

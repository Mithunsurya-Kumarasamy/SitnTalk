import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="bg-white shadow-lg rounded-md pointer-events-auto flex items-center p-4 min-w-[300px] border-l-4"
              style={{
                borderLeftColor: 
                  toast.type === 'success' ? '#22c55e' : 
                  toast.type === 'error' ? '#ef4444' : 
                  '#1A1A1A'
              }}
            >
              <div className="mr-3">
                {toast.type === 'success' && <CheckCircle className="text-green-500 w-6 h-6" />}
                {toast.type === 'error' && <AlertCircle className="text-red-500 w-6 h-6" />}
                {toast.type === 'info' && <Info className="text-cafe-charcoal w-6 h-6" />}
              </div>
              <div className="flex-1 text-sm font-medium text-gray-900">
                {toast.message}
              </div>
              <button onClick={() => removeToast(toast.id)} className="ml-4 text-gray-400 hover:text-gray-600 focus:outline-none">
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

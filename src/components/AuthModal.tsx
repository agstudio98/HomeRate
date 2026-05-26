import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="relative w-full max-w-md bg-white border-6 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-8 z-10"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute -top-4 -right-4 bg-accent border-4 border-black p-2 hover:rotate-90 transition-transform cursor-pointer"
            >
              <X size={24} strokeWidth={3} />
            </button>

            {/* Header */}
            <div className="mb-8">
              <div className="flex gap-4 mb-6">
                <button 
                  onClick={() => setIsLogin(true)}
                  className={`text-2xl font-black uppercase tracking-tighter pb-1 border-b-6 transition-colors ${isLogin ? 'border-black' : 'border-transparent opacity-30'}`}
                >
                  Entrar
                </button>
                <button 
                  onClick={() => setIsLogin(false)}
                  className={`text-2xl font-black uppercase tracking-tighter pb-1 border-b-6 transition-colors ${!isLogin ? 'border-black' : 'border-transparent opacity-30'}`}
                >
                  Unirse
                </button>
              </div>
              <p className="font-black uppercase text-sm opacity-60">
                {isLogin ? 'Bienvenido de vuelta, detective.' : 'Crea tu cuenta y empieza a puntuar.'}
              </p>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              {!isLogin && (
                <div className="flex flex-col gap-2">
                  <label className="font-black uppercase text-xs tracking-widest flex items-center gap-2">
                    <User size={14} className="mono-icon" /> Nombre de Usuario
                  </label>
                  <input 
                    type="text" 
                    placeholder="TU_ALIAS_AQUÍ" 
                    className="border-3 border-black p-4 w-full focus:outline-none focus:bg-accent/10 font-black placeholder:font-normal placeholder:opacity-30"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="font-black uppercase text-xs tracking-widest flex items-center gap-2">
                  <Mail size={14} className="mono-icon" /> Email Corporativo o Personal
                </label>
                <input 
                  type="email" 
                  placeholder="EMAIL@EJEMPLO.COM" 
                  className="border-3 border-black p-4 w-full focus:outline-none focus:bg-accent/10 font-black placeholder:font-normal placeholder:opacity-30"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-black uppercase text-xs tracking-widest flex items-center gap-2">
                  <Lock size={14} className="mono-icon" /> Contraseña Secreta
                </label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="border-3 border-black p-4 w-full focus:outline-none focus:bg-accent/10 font-black placeholder:font-normal placeholder:opacity-30"
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-accent px-6 py-4 font-black uppercase tracking-widest transition-all hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] cursor-pointer flex justify-center items-center gap-3"
              >
                {isLogin ? 'INICIAR SESIÓN' : 'CREAR MI CUENTA'} 
                <ArrowRight size={20} className="mono-icon" />
              </motion.button>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t-3 border-black/10 text-center">
              <p className="text-xs font-black uppercase opacity-40">
                Al continuar, aceptas que tus reseñas sean públicas <span className="mono-emoji text-sm">⚖️</span>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

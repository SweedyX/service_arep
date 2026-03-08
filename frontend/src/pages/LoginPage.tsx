import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Loader2, Mail, XCircle } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const container: import('framer-motion').Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.12,
    },
  },
};

const item: import('framer-motion').Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle radial accent over Zellige background */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] -z-10 opacity-40"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(34,197,94,0.08) 0%, transparent 70%)',
        }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[400px] -z-10 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(16,185,129,0.06) 0%, transparent 70%)',
        }}
        aria-hidden
      />

      <div className="w-full max-w-[900px] flex flex-col-reverse lg:flex-row items-center justify-center gap-8 lg:gap-14">
      <motion.div
        className="w-full max-w-[420px] shrink-0"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="relative bg-white rounded-3xl shadow-2xl shadow-slate-300/25 border border-slate-200/60 overflow-hidden">
          {/* Accent strip */}
          <div
            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-emerald-500 to-green-600"
            aria-hidden
          />
          <div className="relative pl-6 pr-8 py-10">
            <motion.div
              variants={container}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.div variants={item} className="text-center mb-10">
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                  AREPO 
                </h1>
                <p className="text-slate-500 mt-2 text-sm font-medium">
                  Se connecter à votre compte
                </p>
                <div
                  className="mx-auto mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 opacity-80"
                  aria-hidden
                />
              </motion.div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div
                      key="error"
                      role="alert"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-2.5 text-sm text-red-700 bg-red-50/90 border border-red-100 rounded-xl px-4 py-3"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div variants={item}>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Email
                  </label>
                  <div className="relative group">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-green-500 transition-colors duration-200 pointer-events-none" />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 focus:bg-white transition-all duration-200"
                      placeholder="you@example.com"
                    />
                    {isEmailValid && (
                      <CheckCircle2 className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-emerald-500 pointer-events-none" aria-hidden />
                    )}
                    {email.trim() && !isEmailValid && (
                      <XCircle className="absolute right-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-red-500 pointer-events-none" aria-hidden />
                    )}
                  </div>
                </motion.div>

                <motion.div variants={item}>
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700 mb-2"
                  >
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-green-500 transition-colors duration-200 pointer-events-none" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-11 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 focus:bg-white transition-all duration-200"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-green-500/30 transition-all duration-200"
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </motion.div>

                <motion.div variants={item}>
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-white shadow-lg shadow-green-500/25 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:ring-offset-white transition-all duration-200"
                    whileHover={!submitting ? { scale: 1.02, boxShadow: '0 20px 25px -5px rgb(99 102 241 / 0.25), 0 8px 10px -6px rgb(99 102 241 / 0.2)' } : undefined}
                    whileTap={!submitting ? { scale: 0.98 } : undefined}
                    transition={{ duration: 0.2 }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                        Signing in…
                      </>
                    ) : (
                      'Sign in'
                    )}
                  </motion.button>
                </motion.div>

                <motion.div variants={item} className="text-center text-xs text-slate-500">
                  Vous n&apos;avez pas de compte ?{' '}
                  <Link to="/signup" className="font-semibold text-green-600 hover:text-green-700">
                    Créer un compte
                  </Link>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Logo - right side on desktop, above form on mobile */}
      <motion.div
        className="flex flex-col items-center justify-center shrink-0 order-first lg:order-last"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="relative group">
          <div
            className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-amber-100/60 via-slate-100/40 to-green-100/50 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
            aria-hidden
          />
          <div className="relative flex items-center justify-center p-4 lg:p-6 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/60 shadow-xl shadow-slate-300/20">
            <img
              src="/images/favicon.ico"
              alt="AREPO - Armoiries"
              className="h-[100px] lg:h-[310px] w-auto object-contain drop-shadow-md"
            />
          </div>
        </div>
        <p className="mt-3 lg:mt-4 text-xs lg:text-sm font-medium text-slate-600 tracking-wide text-center">Agence Régionale d&apos;Exécution de Projet</p>
        <p className="text-[11px] lg:text-xs text-slate-500 mt-0.5">Oriental · Maroc</p>
      </motion.div>
      </div>
    </div>
  );
}

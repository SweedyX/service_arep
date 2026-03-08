import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { register } from '../lib/api';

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

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passwordsMatch = password.length > 0 && password === passwordConfirm;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!passwordsMatch) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        name,
        email,
        password,
        password_confirmation: passwordConfirm,
      });
      await login(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Inscription échouée');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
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
                <motion.div variants={item} className="text-center mb-8">
                  <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Créer un compte 
                  </h1>
                  <p className="text-slate-500 mt-2 text-sm font-medium">
                    Inscrivez-vous pour accéder à la plateforme.
                  </p>
                  <div
                    className="mx-auto mt-3 h-0.5 w-16 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 opacity-80"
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
                      htmlFor="name"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      Nom complet
                    </label>
                    <div className="relative group">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-green-500 transition-colors duration-200 pointer-events-none" />
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 focus:bg-white transition-all duration-200"
                        placeholder="Nom Prénom"
                      />
                    </div>
                  </motion.div>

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
                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 focus:bg-white transition-all duration-200"
                        placeholder="vous@example.com"
                      />
                      {isEmailValid && (
                        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-emerald-600">
                          Valide
                        </span>
                      )}
                    </div>
                  </motion.div>

                  <motion.div variants={item}>
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      Mot de passe
                    </label>
                    <div className="relative group">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-green-500 transition-colors duration-200 pointer-events-none" />
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full pl-11 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 focus:bg-white transition-all duration-200"
                        placeholder="Au moins 8 caractères"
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
                    <label
                      htmlFor="passwordConfirm"
                      className="block text-sm font-semibold text-slate-700 mb-2"
                    >
                      Confirmer le mot de passe
                    </label>
                    <input
                      id="passwordConfirm"
                      type="password"
                      autoComplete="new-password"
                      value={passwordConfirm}
                      onChange={(e) => setPasswordConfirm(e.target.value)}
                      required
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 focus:bg-white transition-all duration-200"
                      placeholder="Répétez le mot de passe"
                    />
                    {passwordConfirm.length > 0 && !passwordsMatch && (
                      <p className="mt-1 text-xs text-red-600">Les mots de passe doivent être identiques.</p>
                    )}
                  </motion.div>

                  <motion.div variants={item}>
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-white shadow-lg shadow-green-500/25 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:ring-offset-white transition-all duration-200"
                      whileHover={!submitting ? { scale: 1.02 } : undefined}
                      whileTap={!submitting ? { scale: 0.98 } : undefined}
                      transition={{ duration: 0.2 }}
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                          Création du compte…
                        </>
                      ) : (
                        'Créer le compte'
                      )}
                    </motion.button>
                  </motion.div>

                  <motion.div variants={item} className="text-center text-xs text-slate-500">
                    Vous avez déjà un compte ?{' '}
                    <Link to="/login" className="font-semibold text-green-600 hover:text-green-700">
                      Se connecter
                    </Link>
                  </motion.div>
                </form>
              </motion.div>
            </div>
          </div>
        </motion.div>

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
                className="h-[100px] lg:h-[360px] w-auto object-contain drop-shadow-md"
              />
            </div>
          </div>
          <p className="mt-3 lg:mt-4 text-xs lg:text-sm font-medium text-slate-600 tracking-wide text-center">
            Agence Régionale d&apos;Exécution de Projet
          </p>
          <p className="text-[11px] lg:text-xs text-slate-500 mt-0.5">Oriental · Maroc</p>
        </motion.div>
      </div>
    </div>
  );
}


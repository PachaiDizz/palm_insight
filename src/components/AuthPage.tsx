"use client";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { Mail, Lock, ArrowRight, Loader2, Eye, EyeOff, TreePalm, User, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";

type Mode = "login" | "register";

function AuthPageInner({ initialMode = "login" }: { initialMode?: Mode }) {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false); // NEW: show "check your email" state
  const [rememberMe, setRememberMe] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams(); // NEW: read ?confirmed=true from /auth/callback
  const confirmed = searchParams.get("confirmed");

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
    setError("");
    setShowPassword(false);
    setRegistered(false);
  };

  const switchMode = (newMode: Mode) => {
    resetForm();
    setMode(newMode);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await supabase.auth.signInWithPassword({ email, password });
      if (result.error) setError(result.error.message);
      else {
        if (rememberMe) localStorage.setItem("palminsight_remember_email", email);
        else localStorage.removeItem("palminsight_remember_email");
        router.push("/dashboard");
      }
    } catch (err) {
      console.error("Login catch error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // UPDATED: saves name to user_metadata + profiles table, shows "check email" after signup
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (password !== confirmPassword) {
      setError(t("auth.passwordMismatch") || "Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name }, // saves to user_metadata
        },
      });

      if (error) {
        setError(error.message);
      } else if (data.user) {
        // Save/refresh the profile row (safe if a trigger already created it)
        await supabase
          .from("profiles")
          .upsert({ id: data.user.id, full_name: name }, { onConflict: "id" });

        if (data.session) {
          // Email confirmation is disabled — the user is signed in immediately.
          // Send first-timers straight to onboarding, everyone else to the dashboard.
          const { data: plantation } = await supabase
            .from("plantations")
            .select("id")
            .eq("user_id", data.user.id)
            .limit(1)
            .maybeSingle();
          router.push(plantation ? "/dashboard" : "/onboarding/plantation");
        } else {
          // Confirmation still required by the server — fall back to the email screen.
          setRegistered(true);
        }
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Prefill email if the user previously chose "remember me"
  useEffect(() => {
    const saved = localStorage.getItem("palminsight_remember_email");
    if (saved) {
      setEmail(saved);
      setRememberMe(true);
    }
  }, []);

  const handleGoogleLogin = async () => {
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      console.error("Google login error:", error);
      setError(t("auth.errGoogle"));
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError(t("auth.errEnterEmail"));
      return;
    }
    setError("");
    setResetSent(false);
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) setError(error.message);
      else setResetSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const easeOut: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

  const slideVariants = {
    initial: (direction: number) => ({
      x: direction > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    animate: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.35, ease: easeOut },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
      transition: { duration: 0.25 },
    }),
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" style={{ backgroundColor: "var(--bg-base)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px]" style={{ backgroundColor: "rgba(245, 158, 11, 0.12)" }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[100px]" style={{ backgroundColor: "rgba(120, 53, 15, 0.2)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px]" style={{ backgroundColor: "rgba(245, 158, 11, 0.08)" }} />
      </div>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

      <div className="w-full max-w-[440px]">
        <motion.div
          className="relative z-10 rounded-3xl shadow-2xl overflow-hidden border"
          style={{ backgroundColor: "var(--bg-card)", borderColor: "rgba(245, 158, 11, 0.12)", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="p-8 pb-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(to bottom right, #f59e0b, #f59e0b)", boxShadow: "0 10px 15px -3px rgba(245, 158, 11, 0.2)" }}>
                <TreePalm className="w-5 h-5 text-theme" />
              </div>
              <div>
                <span className="font-bold text-xl text-theme tracking-tight block leading-tight">PalmInsight</span>
                <span className="text-[11px] font-medium tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>{t("auth.tagline")}</span>
              </div>
            </div>

            {/* NEW: Email confirmed success banner (shown after /auth/callback redirect) */}
            {confirmed && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3.5 rounded-xl text-sm flex items-center gap-3"
                style={{ backgroundColor: "var(--status-work-bg)", border: "1px solid var(--status-work-bg)", color: "var(--status-work)" }}
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--status-work-bg)" }}>
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <span>{t("auth.confirmed")}</span>
              </motion.div>
            )}

            <AnimatePresence mode="wait" custom={mode === "register" ? 1 : -1}>
              {/* NEW: "Check your email" screen shown after successful signup */}
              {registered ? (
                <motion.div
                  key="registered"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: "linear-gradient(to bottom right, #f59e0b, #f59e0b)", boxShadow: "0 10px 15px -3px rgba(245,158,11,0.2)" }}>
                    <Mail className="w-8 h-8 text-theme" />
                  </div>
                  <h2 className="section-heading text-xl text-theme mb-2">{t("auth.registerSuccess")}</h2>
                  <p className="text-sm mb-1" style={{ color: "var(--text-secondary)" }}>
                    {t("auth.confirmSentTo")}
                  </p>
                  <p className="text-sm font-semibold text-amber-400 mb-5">{email}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {t("auth.confirmInstructions")}
                  </p>
                  <button
                    onClick={() => { resetForm(); setMode("login"); }}
                    className="mt-6 text-sm font-semibold hover:underline underline-offset-4 transition-colors"
                    style={{ color: "var(--accent-amber)" }}
                  >
                    {t("auth.backToSignIn")}
                  </button>
                </motion.div>
              ) : mode === "login" ? (
                <motion.div
                  key="login"
                  custom={1}
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <div className="mb-6">
                    <h1 className="page-title text-2xl text-theme tracking-tight">{t("auth.welcomeBack")}</h1>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>{t("auth.signInSubtitle")}</p>
                  </div>

                  {error && (
                    <div className="mb-5 p-3.5 rounded-xl text-sm flex items-center gap-3" style={{ backgroundColor: "var(--accent-red-light)", borderColor: "var(--accent-red-border)", border: "1px solid", color: "var(--accent-red)" }}>
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--accent-red-light)" }}>
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{t("auth.email")}</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        <input
                          type="email"
                          placeholder="name@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-11 pr-4 py-2.5 rounded-xl text-theme text-sm focus:outline-none focus:ring-2 transition-all"
                          style={{ backgroundColor: "var(--bg-input)", border: "1px solid rgba(245,158,11,0.15)", color: "var(--text-primary)", "--tw-ring-color": "rgba(245,158,11,0.3)" } as React.CSSProperties}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{t("auth.password")}</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder={t("auth.enterPassword")}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-11 pr-12 py-2.5 rounded-xl text-theme text-sm focus:outline-none focus:ring-2 transition-all"
                          style={{ backgroundColor: "var(--bg-input)", border: "1px solid rgba(245,158,11,0.15)", color: "var(--text-primary)", "--tw-ring-color": "rgba(245,158,11,0.3)" } as React.CSSProperties}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center transition-colors"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {resetSent && (
                      <div className="mb-4 p-3.5 rounded-xl text-sm flex items-center gap-3" style={{ backgroundColor: "var(--status-work-bg)", border: "1px solid var(--status-work-bg)", color: "var(--status-work)" }}>
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--status-work-bg)" }}>
                          <CheckCircle className="w-3.5 h-3.5" />
                        </div>
                        <span>{t("auth.resetSent")}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 rounded"
                          style={{ borderColor: "rgba(245,158,11,0.3)", backgroundColor: "var(--bg-input)" }}
                        />
                        <span className="text-sm" style={{ color: "var(--text-muted)" }}>{t("auth.rememberMe")}</span>
                      </label>
                      <button type="button" onClick={handleForgotPassword} className="text-sm font-medium transition-colors" style={{ color: "var(--accent-amber)" }}>
                        {t("auth.forgotPassword")}
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 text-theme py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                      style={{ background: "linear-gradient(to right, #d97706, #f59e0b)", boxShadow: "0 10px 15px -3px rgba(245,158,11,0.2)" }}
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>{t("auth.signInBtn")}</span><ArrowRight className="w-4 h-4" /></>}
                    </button>
                  </form>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0" }}>
                    <div style={{ flex: 1, height: "1px", background: "rgba(16,185,129,0.2)" }} />
                    <span style={{ color: "#6b7c6b", fontSize: "13px" }}>or continue with</span>
                    <div style={{ flex: 1, height: "1px", background: "rgba(16,185,129,0.2)" }} />
                  </div>

                  <button
                    onClick={handleGoogleLogin}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      padding: "12px",
                      borderRadius: "12px",
                      border: "1px solid rgba(16,185,129,0.2)",
                      background: "#0f1a0f",
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 200ms",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#172217")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#0f1a0f")}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    {t("auth.continueWithGoogle")}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="register"
                  custom={1}
                  variants={slideVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <div className="mb-6">
                    <h1 className="page-title text-2xl text-theme tracking-tight">{t("auth.createAccountTitle")}</h1>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>Start tracking your plantation data</p>
                  </div>

                  {error && (
                    <div className="mb-5 p-3.5 rounded-xl text-sm flex items-center gap-3" style={{ backgroundColor: "var(--accent-red-light)", border: "1px solid rgba(239,68,68,0.2)", color: "var(--accent-red)" }}>
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--accent-red-light)" }}>
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        <input
                          type="text"
                          placeholder="Enter your full name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-11 pr-4 py-2.5 rounded-xl text-theme text-sm focus:outline-none focus:ring-2 transition-all"
                          style={{ backgroundColor: "var(--bg-input)", border: "1px solid rgba(245,158,11,0.15)", color: "var(--text-primary)", "--tw-ring-color": "rgba(245,158,11,0.3)" } as React.CSSProperties}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{t("auth.email")}</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        <input
                          type="email"
                          placeholder="name@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-11 pr-4 py-2.5 rounded-xl text-theme text-sm focus:outline-none focus:ring-2 transition-all"
                          style={{ backgroundColor: "var(--bg-input)", border: "1px solid rgba(245,158,11,0.15)", color: "var(--text-primary)", "--tw-ring-color": "rgba(245,158,11,0.3)" } as React.CSSProperties}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{t("auth.password")}</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder={t("auth.createStrongPassword")}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-11 pr-12 py-2.5 rounded-xl text-theme text-sm focus:outline-none focus:ring-2 transition-all"
                          style={{ backgroundColor: "var(--bg-input)", border: "1px solid rgba(245,158,11,0.15)", color: "var(--text-primary)", "--tw-ring-color": "rgba(245,158,11,0.3)" } as React.CSSProperties}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center transition-colors"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{t("auth.confirmPassword")}</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder={t("auth.confirmYourPassword")}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full pl-11 pr-12 py-2.5 rounded-xl text-theme text-sm focus:outline-none focus:ring-2 transition-all"
                          style={{ backgroundColor: "var(--bg-input)", border: "1px solid rgba(245,158,11,0.15)", color: "var(--text-primary)", "--tw-ring-color": "rgba(245,158,11,0.3)" } as React.CSSProperties}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3.5 flex items-center transition-colors"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 text-theme py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                      style={{ background: "linear-gradient(to right, #d97706, #f59e0b)", boxShadow: "0 10px 15px -3px rgba(245,158,11,0.2)" }}
                    >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><span>{t("auth.createAccountBtn")}</span><ArrowRight className="w-4 h-4" /></>}
                    </button>
                  </form>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0" }}>
                    <div style={{ flex: 1, height: "1px", background: "rgba(16,185,129,0.2)" }} />
                    <span style={{ color: "#6b7c6b", fontSize: "13px" }}>or continue with</span>
                    <div style={{ flex: 1, height: "1px", background: "rgba(16,185,129,0.2)" }} />
                  </div>

                  <button
                    onClick={handleGoogleLogin}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      padding: "12px",
                      borderRadius: "12px",
                      border: "1px solid rgba(16,185,129,0.2)",
                      background: "#0f1a0f",
                      color: "white",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 200ms",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#172217")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#0f1a0f")}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    {t("auth.continueWithGoogle")}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!registered && (
            <div className="px-8 py-5 border-t" style={{ backgroundColor: "rgba(245,158,11,0.08)", borderColor: "var(--border-default)" }}>
              <p className="text-center text-sm" style={{ color: "var(--text-muted)" }}>
                {mode === "login" ? (
                  <>
                    {t("auth.noAccount")}{" "}
                    <button onClick={() => switchMode("register")} className="font-semibold hover:underline underline-offset-4 transition-colors" style={{ color: "var(--accent-amber)" }}>
                      {t("auth.register")}
                    </button>
                  </>
                ) : (
                  <>
                    {t("auth.hasAccount")}{" "}
                    <button onClick={() => switchMode("login")} className="font-semibold hover:underline underline-offset-4 transition-colors" style={{ color: "var(--accent-amber)" }}>
                      {t("auth.login")}
                    </button>
                  </>
                )}
              </p>
            </div>
          )}
        </motion.div>

        <p className="text-center text-xs mt-6" style={{ color: "var(--text-muted)" }}>
          By continuing, you agree to our Terms and Privacy Policy
        </p>
      </div>
    </div>
  );
}

// Wrapped in Suspense because useSearchParams() requires it in Next.js App Router
export default function AuthPage({ initialMode = "login" }: { initialMode?: Mode }) {
  return (
    <Suspense>
      <AuthPageInner initialMode={initialMode} />
    </Suspense>
  );
}



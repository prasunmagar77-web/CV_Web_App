"use client";

import { Eye, EyeOff, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AuthLayout } from "../components/auth/AuthLayout";
import {
  authService,
  getApiErrorMessage,
  resumeService,
} from "../services/api";
import { useForm } from "react-hook-form";
import { login } from "@/api/auth";
import { toast } from "react-toastify";
import useAuthStore from "@/stores/Auth.stores";

export default function LoginView() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();
  const { loginUser } = useAuthStore.getState();

  const searchParams = useSearchParams();
  const pendingTemplate = searchParams.get("template");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStatus, setForgotStatus] = useState(null);
  const [forgotError, setForgotError] = useState(null);
  const [forgotSending, setForgotSending] = useState(false);

  const validate = () => {
    const errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (!password) {
      errors.password = "Enter your password.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const fillDemoAccount = () => {
    setEmail("alex.morgan@draftwell.app");
    setPassword("Draftwell2026!");
    setFieldErrors({});
    setFormError(null);
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setForgotError(null);
    setForgotStatus(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail.trim())) {
      setForgotError("Please enter a valid email address.");
      return;
    }
    setForgotSending(true);
    try {
      const msg = await authService.forgotPassword(forgotEmail.trim());
      setForgotStatus(msg);
    } catch (err) {
      setForgotError(
        getApiErrorMessage(err, "Unable to send reset instructions."),
      );
    } finally {
      setForgotSending(false);
    }
  };

  function submitForm(data) {
    console.log(data);
    login({ ...data })
      .then((res) => {
        loginUser({ user: res.data });
        toast.success("Login successful");
         router.push("/");
      })
      .catch((err) => {
        console.log(err.response);

        toast.error(err?.response.data?.msg);
      });
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your saved resumes and live A4 editor."
    >
      <div>
        {errors.password && (
          <p className="bg-red-200 border-red-700 border-2 rounded p-2 text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit(submitForm)}
        noValidate
        className="space-y-4"
      >
        {formError && (
          <div
            role="alert"
            className="px-3.5 py-2.5 text-[13px] text-[#B91C1C] dark:text-red-300 bg-[#FEF2F2] dark:bg-red-950/40 border border-[#FECACA] dark:border-red-900/60 rounded-lg"
          >
            {formError}
          </div>
        )}

        <div>
          <label
            htmlFor="login-email"
            className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            name="email"
            {...register("email")}
            placeholder="name@company.com"
            className={`w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 ${
              fieldErrors.email
                ? "border-[#DC2626] dark:border-red-500"
                : "border-[#E2E8F0] dark:border-slate-700 focus:border-[#2563EB]"
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-[12px] text-[#DC2626] dark:text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              name="password"
              {...register("password", {
                minLength: {
                  value: 8,
                  message: "password most be grater than 8",
                },
              })}
              placeholder="Enter your password"
              className={`w-full pl-3.5 pr-10 py-2.5 text-[14px] bg-white dark:bg-slate-900 border rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 ${
                fieldErrors.password
                  ? "border-[#DC2626] dark:border-red-500"
                  : "border-[#E2E8F0] dark:border-slate-700 focus:border-[#2563EB]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {fieldErrors.password && (
            <p className="mt-1 text-[12px] text-[#DC2626] dark:text-red-400">
              {fieldErrors.password}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 pt-0.5">
          <label className="inline-flex items-center gap-2 text-[13px] text-[#334155] dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#CBD5E1] dark:border-slate-700 text-[#2563EB] focus:ring-[#2563EB]"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setForgotEmail(email);
              setForgotStatus(null);
              setForgotError(null);
              setForgotOpen(true);
            }}
            className="text-[13px] font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {isSubmitting ? "Signing in..." : "Log in"}
        </button>

        <div className="pt-2 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-3">
          <span className="text-[12.5px] text-[#64748B] dark:text-slate-400">
            Want to explore with sample data?
          </span>
          <button
            type="button"
            onClick={fillDemoAccount}
            className="text-[12.5px] font-medium text-[#0F172A] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-blue-400 underline underline-offset-2"
          >
            Use demo account
          </button>
        </div>
      </form>

      <p className="mt-6 text-[13.5px] text-[#64748B] dark:text-slate-400">
        Don&apos;t have an account?{" "}
        <Link
          href={
            pendingTemplate
              ? `/register?template=${pendingTemplate}`
              : "/register"
          }
          className="font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300"
        >
          Create an account
        </Link>
      </p>

      <AnimatePresence>
        {forgotOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 dark:bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="forgot-password-title"
            onClick={() => setForgotOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.16 }}
              className="w-full max-w-[420px] bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-2">
                <h2
                  id="forgot-password-title"
                  className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100"
                >
                  Reset your password
                </h2>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[13.5px] text-[#64748B] dark:text-slate-400 mb-4">
                Enter your account email and we will send password reset
                instructions.
              </p>
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#2563EB]"
                />
                {forgotError && (
                  <p className="text-[12.5px] text-[#DC2626] dark:text-red-400">
                    {forgotError}
                  </p>
                )}
                {forgotStatus && (
                  <p className="text-[12.5px] text-[#16A34A] dark:text-emerald-300 bg-[#F0FDF4] dark:bg-emerald-950/40 border border-[#BBF7D0] dark:border-emerald-900/60 rounded-lg px-3 py-2">
                    {forgotStatus}
                  </p>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="px-3.5 py-2 text-[13.5px] font-medium text-[#334155] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={forgotSending}
                    className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg"
                  >
                    {forgotSending ? "Sending..." : "Send reset link"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}

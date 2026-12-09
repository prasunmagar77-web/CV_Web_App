"use client";

import { Eye, EyeOff, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AuthLayout } from "../components/auth/AuthLayout";
import { useAuth } from "../context/AuthContext";
import { getTemplateById } from "../data/templates";
import { getApiErrorMessage, resumeService } from "../services/api";
import { useForm } from "react-hook-form";
import { signup } from "@/api/auth";
import { toast } from "react-toastify";
import useAuthStore from "@/stores/Auth.stores";

export default function RegisterView() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();

  const {registerUser} = useAuthStore.getState();



  const searchParams = useSearchParams();
  const pendingTemplate = searchParams.get("template");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function submitForm(data) {
    signup({ ...data })
      .then((res) => {
        registerUser({user: res.data})
        toast.success("registerd successful....");
        router.push("/");
      })
      .catch((err) => toast.error(err?.response.data?.msg));
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start drafting structured resumes with live A4 preview and PDF export."
    >
      <div className="p-2">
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
            htmlFor="reg-name"
            className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Full name
          </label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            name="name"
            {...register("name", { minLength: 3 })}
            placeholder="Claire Bennett"
            className={`w-full px-3.5 py-2.5 text-[14px] bg-white dark:bg-slate-900 border rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 ${
              fieldErrors.name
                ? "border-[#DC2626] dark:border-red-500"
                : "border-[#E2E8F0] dark:border-slate-700 focus:border-[#2563EB]"
            }`}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-[12px] text-[#DC2626] dark:text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Email address
          </label>
          <input
            id="reg-email"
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
            htmlFor="reg-password"
            className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              name="new-password"
              {...register("new-password", {
                minLength: {
                  value: 8,
                  message: "password must be grater than 8",
                },
              })}
              placeholder="At least 6 characters"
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

        <div>
          <label
            htmlFor="reg-confirm"
            className="block text-[13px] font-medium text-[#0F172A] dark:text-slate-200 mb-1.5"
          >
            Confirm password
          </label>
          <div className="relative">
            <input
              id="reg-confirm"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              name="new-passowrd"
              {...register("confirm-password", {
                minLength: {
                  value: 8,
                  message: "password must be grater than 8",
                },
              })}
              placeholder="Re-enter your password"
              className={`w-full pl-3.5 pr-10 py-2.5 text-[14px] bg-white dark:bg-slate-900 border rounded-lg text-[#0F172A] dark:text-slate-100 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 ${
                fieldErrors.confirmPassword
                  ? "border-[#DC2626] dark:border-red-500"
                  : "border-[#E2E8F0] dark:border-slate-700 focus:border-[#2563EB]"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={
                showConfirm ? "Hide confirm password" : "Show confirm password"
              }
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100"
            >
              {showConfirm ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          {fieldErrors.confirmPassword && (
            <p className="mt-1 text-[12px] text-[#DC2626] dark:text-red-400">
              {fieldErrors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {isSubmitting ? "Creating account..." : "create account"}
        </button>
      </form>

      <p className="mt-6 text-[13.5px] text-[#64748B] dark:text-slate-400">
        Already have an account?{" "}
        <Link
          href={
            pendingTemplate ? `/login?template=${pendingTemplate}` : "/login"
          }
          className="font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}

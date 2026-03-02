"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { useToast } from "@/components/ToastProvider";

export default function HrLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { data: session, status } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (status !== "authenticated") {
      return;
    }

    if (session?.user?.role === "hr") {
      router.replace("/hr/dashboard");
      return;
    }

    if (session?.user?.role === "intern") {
      router.replace("/interview");
    }
  }, [router, session?.user?.role, status]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        role: "hr",
        email: email.trim(),
        password
      });

      if (result?.ok) {
        toast("HR login successful.", "success");
        router.push("/hr/dashboard");
        router.refresh();
        return;
      }

      setError("Invalid HR email or password.");
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-4 py-8 sm:px-6">
      <section className="glass-card w-full rounded-3xl p-6 sm:p-8">
        <p className="text-sm font-semibold text-emerald-700">HR Login</p>
        <h1 className="mt-2 text-3xl font-bold text-emerald-950">Secure HR Access</h1>
        <p className="mt-2 text-sm text-emerald-900/75">
          Use your HR credentials to create intern IDs and monitor submissions.
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              type="text"
              value={email}
              required
              onChange={(event) => setEmail(event.target.value)}
              placeholder="hrinterviewtask@1234"
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              value={password}
              required
              onChange={(event) => setPassword(event.target.value)}
              placeholder="hrinterviewtask@7392"
            />
          </div>

          {error ? <p className="text-sm font-medium text-rose-700">{error}</p> : null}

          <button className="btn-primary w-full" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Open HR Dashboard"}
          </button>
        </form>

        <p className="mt-5 text-sm text-emerald-900/75">
          Intern login: <Link href="/login" className="font-semibold text-emerald-800">Go to /login</Link>
        </p>
      </section>
    </main>
  );
}

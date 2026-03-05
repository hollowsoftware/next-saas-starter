import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <div className="w-full max-w-sm space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">{brand.name}</h1>
        <p className="text-muted-foreground mt-1">Sign in to your account</p>
      </div>
      <LoginForm />
    </div>
  );
}

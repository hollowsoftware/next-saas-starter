import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Create Account" };

export default function RegisterPage() {
  return (
    <div className="w-full max-w-sm space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">{brand.name}</h1>
        <p className="text-muted-foreground mt-1">Create your account</p>
      </div>
      <RegisterForm />
    </div>
  );
}

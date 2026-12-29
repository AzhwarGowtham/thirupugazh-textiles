"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LoginForm from "@/components/LoginForm";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { user } = useAuth();
  const router = useRouter();
  useEffect(() => { if (user) router.replace("/account"); }, [user, router]);
  return (
    <div className="container-x py-12">
      <h1 className="mb-6 text-center text-3xl">Login</h1>
      <LoginForm />
    </div>
  );
}

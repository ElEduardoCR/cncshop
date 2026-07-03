"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { currentUser } from "@/lib/auth";

export default function HomePage() {
  const router = useRouter();
  useEffect(() => {
    const u = currentUser();
    router.replace(u ? "/dashboard" : "/login");
  }, [router]);
  return null;
}

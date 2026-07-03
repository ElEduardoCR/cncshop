import { ShellProvider } from "@/components/layout/ShellProvider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <ShellProvider>{children}</ShellProvider>;
}

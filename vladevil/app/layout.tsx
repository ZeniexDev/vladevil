import "../styles/globals.css";
import { StatusRing } from "@/components/StatusRing";
import { CommandBar } from "@/components/CommandBar";

export const metadata = {
  title: "VLADEVIL // Command",
  description: "Sealed operations intelligence",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-void text-white antialiased">
        {/* persistent scanlines */}
        <div className="fixed inset-0 pointer-events-none scanlines opacity-30 z-0" />

        <div className="relative z-10 min-h-screen flex flex-col">
          <header className="flex items-center justify-between px-6 py-4 border-b border-red-900/20">
            <StatusRing />
            <CommandBar />
            <div className="w-32 text-right">
              <div className="text-[10px] tracking-widest text-white/30">OPERATOR</div>
              <div className="text-xs text-cyan-300/80">LOCAL</div>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}

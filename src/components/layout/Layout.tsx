
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/home/FooterSection";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <FooterSection />
    </div>
  );
};

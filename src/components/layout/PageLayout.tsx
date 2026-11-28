import { createContext, ReactNode, useContext, useState } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AuditModal } from "@/components/modals/AuditModal";

interface AuditContextValue {
  openAuditModal: (score?: number) => void;
}

const AuditModalContext = createContext<AuditContextValue>({
  openAuditModal: () => {},
});

export function useGlobalAuditModal() {
  return useContext(AuditModalContext);
}

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialScore, setInitialScore] = useState<number | undefined>(undefined);

  const openAuditModal = (score?: number) => {
    setInitialScore(score);
    setIsOpen(true);
  };

  return (
    <AuditModalContext.Provider value={{ openAuditModal }}>
      <div className="min-h-screen bg-[#05080F] text-[#F5F7FA] flex flex-col overflow-x-clip selection:bg-[#0066FF]/35 selection:text-white">
        <Navbar onBookStrategyCall={() => openAuditModal()} />
        <main className="flex-1 min-w-0">{children}</main>
        <Footer />
        <AuditModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          initialScore={initialScore}
        />
      </div>
    </AuditModalContext.Provider>
  );
}

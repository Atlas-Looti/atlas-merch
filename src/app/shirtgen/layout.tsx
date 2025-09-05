'use client';

import { AuthGuard } from "@/features/shirtgen/components/layout/AuthGuard";
import { InsufficientBalanceModal } from "@/features/shirtgen/components/ui/InsufficientBalanceModal";
import { RecoveryPrompt } from "@/features/shirtgen/components/ui/RecoveryPrompt";
import { Toast } from "@/features/shirtgen/components/ui/Toast";
import { ShirtDataProvider } from "@/features/shirtgen/context/ShirtDataContext";
import { useShirtData } from "@/features/shirtgen/context/useShirtData";
import { useEchoErrorToast } from "@/features/shirtgen/hooks/useEchoErrorToast";
import { useRecoveryPrompt } from "@/features/shirtgen/hooks/useRecoveryPrompt";
import { EchoProvider, type EchoConfig } from "@merit-systems/echo-react-sdk";
import { Analytics } from "@vercel/analytics/react";

const echoConfig: EchoConfig = {
  appId: "60601628-cdb7-481e-8f7e-921981220348",
  baseEchoUrl: "https://echo.merit.systems",
};

function ShirtgenContent({ children }: { children: React.ReactNode }) {
  const {
    showRecoveryPrompt,
    recoveryData,
    recoverWork,
    startFresh,
    dismissRecovery,
  } = useRecoveryPrompt();

  const { toast, hideToast } = useEchoErrorToast();
  const { showInsufficientBalanceModal, setShowInsufficientBalanceModal } =
    useShirtData();

  return (
    <>
      <AuthGuard>
        {children}
      </AuthGuard>

      {/* Recovery Prompt - Global overlay */}
      {showRecoveryPrompt && recoveryData && (
        <RecoveryPrompt
          recoveryData={recoveryData}
          onRecover={recoverWork}
          onStartFresh={startFresh}
          onDismiss={dismissRecovery}
        />
      )}

      {/* Echo Error Toast */}
      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={hideToast}
        duration={4000}
      />

      {/* Insufficient Balance Modal */}
      <InsufficientBalanceModal
        isOpen={showInsufficientBalanceModal}
        onClose={() => setShowInsufficientBalanceModal(false)}
      />
    </>
  );
}

export default function ShirtgenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EchoProvider config={echoConfig}>
      <ShirtDataProvider>
        <ShirtgenContent>{children}</ShirtgenContent>
        <Analytics />
      </ShirtDataProvider>
    </EchoProvider>
  );
}
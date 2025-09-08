import { useEffect, useRef, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/stores";
import { checkPaymentStatus } from "@/stores/freelancer/connections/buyConnections/buyConnectionsActions";
import { setIsPolling } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import { showToast, ToastSeverity } from "@/stores/toast";
import { PAYMENT_POLLING_CONFIG } from "@/config/payment";

interface UsePaymentPollingOptions {
  expectedCredits: number;
  intervalMs?: number;
  maxAttempts?: number;
  onStatusChange?: (status: "pending" | "paid" | "canceled" | "refunded") => void;
  onComplete?: (status: "paid" | "canceled" | "refunded") => void;
}

export const usePaymentPolling = ({
  expectedCredits,
  intervalMs = PAYMENT_POLLING_CONFIG.intervalMs,
  maxAttempts = PAYMENT_POLLING_CONFIG.maxAttempts,
  onStatusChange,
  onComplete,
}: UsePaymentPollingOptions) => {
  const dispatch = useAppDispatch();
  const isPolling = useAppSelector((state) => state.buyConnections.isPolling);
  const paymentStatus = useAppSelector((state) => state.buyConnections.paymentStatus);
  const initialBalance = useAppSelector((state) => state.buyConnections.initialBalance);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const attemptsRef = useRef(0);
  const lastStatusRef = useRef<string | undefined>(undefined);

  const stopPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    dispatch(setIsPolling(false));
    attemptsRef.current = 0;
  }, [dispatch]);

  const startPolling = useCallback(() => {
    if (isPolling || !initialBalance) return;

    dispatch(setIsPolling(true));
    attemptsRef.current = 0;

    const poll = async () => {
      try {
        attemptsRef.current += 1;

        if (attemptsRef.current > maxAttempts) {
          stopPolling();
          dispatch(
            showToast({
              message:
                "Tempo limite excedido para verificação do pagamento. O status será atualizado automaticamente via webhook.",
              severity: ToastSeverity.Info,
            })
          );
          return;
        }

        const result = await dispatch(
          checkPaymentStatus({
            expectedCredits,
            initialBalance,
          })
        ).unwrap();

        if (result.status !== lastStatusRef.current) {
          lastStatusRef.current = result.status;
          onStatusChange?.(result.status as "pending" | "paid" | "canceled" | "refunded");
        }

        if (result.final) {
          stopPolling();
          onComplete?.(result.status as "paid" | "canceled" | "refunded");

          if (result.status === "paid") {
            dispatch(
              showToast({
                message: "Pagamento aprovado! Seus créditos foram adicionados.",
                severity: ToastSeverity.Success,
              })
            );
          }
        }
      } catch (error) {
        console.error("Erro durante polling:", error);

        if (attemptsRef.current > 10) {
          dispatch(
            showToast({
              message:
                "Dificuldade para verificar status. O pagamento será processado automaticamente quando aprovado.",
              severity: ToastSeverity.Warning,
            })
          );
        }
      }
    };

    // Primeira verificação imediata
    poll();

    intervalRef.current = setInterval(poll, intervalMs);
  }, [
    expectedCredits,
    initialBalance,
    isPolling,
    maxAttempts,
    intervalMs,
    dispatch,
    stopPolling,
    onStatusChange,
    onComplete,
  ]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (paymentStatus && ["paid", "canceled", "refunded"].includes(paymentStatus)) {
      stopPolling();
    }
  }, [paymentStatus, stopPolling]);

  return {
    isPolling,
    paymentStatus,
    startPolling,
    stopPolling,
    attempts: attemptsRef.current,
  };
};

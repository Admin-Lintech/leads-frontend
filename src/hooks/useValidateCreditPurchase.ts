import { useCallback } from "react";
import apiClient from "@/api/api";
import { useAppDispatch, useAppSelector } from "@/stores";
import { setConnections } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import { setSettings } from "@/stores/settings";
import { showToast, ToastSeverity } from "@/stores/toast";

export function useValidateCreditPurchase() {
  const dispatch = useAppDispatch();
  const currentSettings = useAppSelector((state) => state.settings);

  return useCallback(
    async (connections: number) => {
      try {
        const response = await apiClient.get("/settings");
        const latestSettings = {
          creditPrice: parseInt(response.data.credit_price, 10),
          minCreditValue: parseInt(response.data.min_credit_value, 10),
          maxCreditValue: parseInt(response.data.max_credit_value, 10),
        };

        const settingsChanged =
          latestSettings.creditPrice !== currentSettings.creditPrice ||
          latestSettings.minCreditValue !== currentSettings.minCreditValue ||
          latestSettings.maxCreditValue !== currentSettings.maxCreditValue;

        if (settingsChanged) {
          dispatch(setSettings(latestSettings));
        }

        if (
          connections < latestSettings.minCreditValue ||
          connections > latestSettings.maxCreditValue
        ) {
          const correctedConnections = Math.min(
            Math.max(connections, latestSettings.minCreditValue),
            latestSettings.maxCreditValue
          );

          dispatch(setConnections(correctedConnections));
          dispatch(
            showToast({
              message:
                "As configurações de compra foram atualizadas. Ajuste a quantidade de conexões para continuar.",
              severity: ToastSeverity.Warning,
            })
          );

          return false;
        }

        if (settingsChanged) {
          dispatch(
            showToast({
              message:
                "As configurações de compra foram atualizadas. Confira os novos valores antes de finalizar.",
              severity: ToastSeverity.Info,
            })
          );
        }

        return true;
      } catch {
        dispatch(
          showToast({
            message:
              "Não foi possível validar as configurações de compra. Tente novamente.",
            severity: ToastSeverity.Error,
          })
        );

        return false;
      }
    },
    [dispatch, currentSettings]
  );
}

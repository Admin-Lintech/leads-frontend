import { DashboardRoutes } from "@/router/dashboardRoutes";
import { useAppDispatch, useAppSelector } from "@/stores";
import { hideSuccessModal } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import { Dialog, DialogContent, DialogContentText, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ConfirmedPaymentModal() {
  const dispatch = useAppDispatch();
  const { showSuccessModal } = useAppSelector((state) => state.buyConnections);
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (showSuccessModal) {
      setTimer(
        setTimeout(() => {
          dispatch(hideSuccessModal());
          navigate(DashboardRoutes.CONNECTIONS);
        }, 5000)
      );
    }

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [showSuccessModal]);

  return (
    <Dialog open={showSuccessModal}>
      <DialogContent>
        <DialogContentText>
          <Typography variant="h6" color="primary.main">
            Pagamento confirmado!
          </Typography>
        </DialogContentText>
      </DialogContent>
    </Dialog>
  );
}

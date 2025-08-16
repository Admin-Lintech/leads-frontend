import { DashboardRoutes } from "@/router/dashboardRoutes";
import { useAppDispatch, useAppSelector } from "@/stores";
import { hideSuccessModal } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import { Dialog, DialogContent, Typography, Box } from "@mui/material";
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
    <Dialog 
      open={showSuccessModal}
      PaperProps={{
        sx: {
          width: '749px',
          height: '548px',
          background: '#FCFDFF',
          border: '1px solid #B0C7E6',
          boxShadow: '4px 4px 12px rgba(0, 0, 0, 0.2)',
          borderRadius: '36px',
          maxWidth: 'none',
          margin: 0
        }
      }}
    >
      <DialogContent
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '48px 64px',
          gap: '48px',
          height: '100%'
        }}
      >
        {/* Ícone de pagamento confirmado */}
        <Box
          sx={{
            width: '254px',
            height: '254px',
            background: '#E8F4FD',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '120px'
          }}
        >
          ✓
        </Box>

        {/* Container do texto */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '24px',
            width: '621px',
            textAlign: 'center'
          }}
        >
          {/* Título */}
          <Typography
            sx={{
              fontFamily: 'Roboto',
              fontWeight: 700,
              fontSize: '36px',
              lineHeight: '42px',
              letterSpacing: '-0.02em',
              color: '#004AAD',
              margin: 0
            }}
          >
            Pagamento confirmado!
          </Typography>

          {/* Subtexto */}
          <Typography
            sx={{
              fontFamily: 'Roboto',
              fontWeight: 400,
              fontSize: '24px',
              lineHeight: '28px',
              letterSpacing: '-0.02em',
              color: '#001A3D',
              textAlign: 'center',
              margin: 0
            }}
          >
            Daqui alguns minutos você receberá um e-mail no endereço fernandamonteiro@email.com.br com todos os detalhes da sua compra.
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

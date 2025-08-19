import React from 'react';
import { Alert, AlertTitle, Button, Box } from '@mui/material';
import { LocationOff, Settings } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { DashboardRoutes } from '@/router/dashboardRoutes';

const LocationBanner: React.FC = () => {
  const navigate = useNavigate();

  const handleGoToProfile = () => {
    navigate(DashboardRoutes.PROFILE);
  };

  return (
    <Alert 
      severity="warning" 
      icon={<LocationOff />}
      sx={{ 
        mb: 3,
        borderRadius: '12px',
        backgroundColor: '#FFF8E1',
        borderColor: '#FFB74D',
        '& .MuiAlert-message': {
          flex: 1
        }
      }}
      action={
        <Button
          size="small"
          startIcon={<Settings />}
          onClick={handleGoToProfile}
          sx={{
            color: '#F57C00',
            textTransform: 'none',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: 'rgba(245, 124, 0, 0.04)'
            }
          }}
        >
          Completar Perfil
        </Button>
      }
    >
      <AlertTitle sx={{ fontWeight: 600, color: '#E65100' }}>
        Melhore sua busca por projetos
      </AlertTitle>
      <Box sx={{ color: '#EF6C00' }}>
        Complete seu CEP no perfil para ver os projetos ordenados por proximidade. 
        Projetos mais próximos aparecerão primeiro!
      </Box>
    </Alert>
  );
};

export default LocationBanner;

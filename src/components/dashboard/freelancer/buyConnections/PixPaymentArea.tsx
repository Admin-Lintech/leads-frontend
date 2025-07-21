import { Button, Divider, Grid, Icon, List, ListItem, Typography } from "@mui/material";
import { FaCreditCard } from "react-icons/fa";

export default function PixPaymentArea() {
  return (
    <Grid size={12}>
      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1, fontSize: "1rem" }}>
        Instruções para pagamento PIX:
      </Typography>
      <ul style={{ listStyleType: "disc", paddingLeft: "2rem", marginTop: 0 }}>
        <li>
          <Typography variant="body1">Abra seu aplicativo bancário ou de pagamento.</Typography>
        </li>
        <li>
          <Typography variant="body1">Selecione a opção de pagamento via PIX.</Typography>
        </li>
        <li>
          <Typography variant="body1"> Insira a chave PIX do destinatário.</Typography>
        </li>
      </ul>

      <Divider sx={{ my: 3 }} />
      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{
          borderRadius: "8px",
          padding: "0.8rem 1rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          textTransform: "none",
        }}
      >
        <Icon
          sx={{
            position: "relative",
            bottom: "0.3rem",
          }}
        >
          <FaCreditCard />
        </Icon>
        <Typography>Gerar código de pagamento</Typography>
      </Button>
    </Grid>
  );
}

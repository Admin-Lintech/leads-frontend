import type { CustomPalette } from "@/theme/palette";
import { Box, Divider, Grid, Icon, TextField, Typography } from "@mui/material";
import { FaLock, FaMinusSquare, FaPlusSquare } from "react-icons/fa";

export default function BuyDetailsCard({ paymentGenerated }: { paymentGenerated: boolean }) {
  return (
    <Box
      sx={{
        backgroundColor: "primary.main",
        color: "#fff",
        padding: "3rem 2rem",
        borderRadius: "8px",
        width: "100%",
      }}
    >
      <Grid
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Typography variant="body1" sx={{ mb: 1 }}>
          Total a pagar
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
          <strong>R$ 100,00</strong>
        </Typography>
        <Grid display={"flex"} alignItems="center" gap={1} mb={2}>
          <Icon
            sx={{
              color: "green",
              fontSize: "1rem",
            }}
          >
            <FaLock />
          </Icon>
          <Typography variant="body2">Pagamento seguro</Typography>
        </Grid>
        <Divider sx={{ width: "100%", mb: 2, backgroundColor: "gray.300" }} />
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            textAlign: "left",
            width: "100%",
            color: (theme) => (theme.palette as CustomPalette).blue[400],
          }}
        >
          Resumo do pedido
        </Typography>
        <Grid
          display={"flex"}
          mb={2}
          alignItems="center"
          justifyContent={"space-between"}
          width={"100%"}
        >
          <Typography>Conexões</Typography>
          {paymentGenerated ? (
            <Typography sx={{ display: "block" }}>5</Typography>
          ) : (
            <Grid
              display={"flex"}
              alignItems="center"
              gap={1}
              ml={2}
              sx={{
                width: "20%",
              }}
            >
              <Icon
                sx={{
                  fontSize: "1rem",
                }}
              >
                <FaMinusSquare />
              </Icon>
              <TextField
                value="5"
                variant="outlined"
                sx={{
                  backgroundColor: "#fff",
                  width: "auto",
                  borderRadius: "5px",
                  "& input": {
                    padding: "0.2rem 0.5rem",
                    textAlign: "center",
                  },
                }}
              />
              <Icon
                sx={{
                  fontSize: "1rem",
                }}
              >
                <FaPlusSquare />
              </Icon>
            </Grid>
          )}

          <Typography sx={{ fontWeight: "bold", ml: 1 }}>
            <strong>R$ 100,00</strong>
          </Typography>
        </Grid>
        <Divider sx={{ width: "100%", mb: 3, backgroundColor: "gray.300" }} />
        <Grid display={"flex"} flexDirection="column" gap={1} size={12}>
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"} size={12}>
            <Typography
              variant="body2"
              sx={{
                color: (theme) => (theme.palette as CustomPalette).blue[400],
              }}
            >
              Subtotal
            </Typography>
            <Typography variant="body1">R$ 100,00</Typography>
          </Grid>
          {/* <Grid
                    display={"flex"}
                    alignItems="center"
                    justifyContent={"space-between"}
                    size={12}
                  >
                    <Typography
                      sx={{
                        color: (theme) => (theme.palette as CustomPalette).blue[400],
                      }}
                      variant="body2"
                    >
                      Desconto
                    </Typography>
                    <Typography variant="body1">-R$ 5,00</Typography>
                  </Grid> */}
          <Grid display={"flex"} alignItems="center" justifyContent={"space-between"} size={12}>
            <Typography
              sx={{
                color: (theme) => (theme.palette as CustomPalette).blue[400],
              }}
              variant="body2"
            >
              Parcelas
            </Typography>
            <Typography variant="body1">1x R$ 100,00</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ width: "100%", my: 3, backgroundColor: "gray.300" }} />
        <Grid display={"flex"} alignItems="center" justifyContent={"space-between"} size={12}>
          <Typography variant="body2">Total</Typography>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            <strong>R$ 100,00</strong>
          </Typography>
        </Grid>
      </Grid>
    </Box>
  );
}

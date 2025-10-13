import type { CustomPalette } from "@/theme/palette";
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  Grid,
  Icon,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { FaCreditCard, FaPlus } from "react-icons/fa";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CardRegisterField } from "./styles";
import { useMask } from "@/hooks/useMask";
import { useAppDispatch, useAppSelector } from "@/stores";
import useSettings from "@/hooks/useSettings";
import { cardSchema, type CardFormData } from "@/schemas/freelancer/connections/cardPayment";
import { showReviewModal, setInstallments } from "@/stores/freelancer/connections/buyConnections/buyConnections";
import CardReviewModal from "./CardReviewModal";

const cards = [
  {
    id: "1",
    brand: "Visa",
    last4: "1234",
  },
];

export default function CardPaymentArea() {
  const [showAddCardForm, setShowAddCardForm] = useState(true);

  const { connections, isProcessingPayment: isLoading } = useAppSelector(
    (state) => state.buyConnections
  );
  const settings = useSettings();
  const dispatch = useAppDispatch();
  const [formSnapshot, setFormSnapshot] = useState<CardFormData | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      cardType: "credit",
      holderName: "",
      cardNumber: "",
      cvv: "",
      expiryDate: "",
      installments: "1",
      holderDocument: "",
    },
  });

  const cardType = watch("cardType");

  const cardNumberMask = useMask({
    pattern: "9999 9999 9999 9999",
    placeholder: "0000 0000 0000 0000",
  });

  const cardDateMask = useMask({
    pattern: "99/9999",
    placeholder: "MM/AAAA",
  });

  const cpfMask = useMask({
    pattern: "999.999.999-99",
    placeholder: "xxx.xxx.xxx-xx",
  });

  const onSubmit = (data: CardFormData) => {
    dispatch(showReviewModal());
    setFormSnapshot(data);
  };

  const installmentOptions = Array.from({ length: 12 }, (_, i) => i + 1);

  const totalPrice = connections * settings.creditPrice;

  if (showAddCardForm) {
    return (
      <>
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
            {/* <Button
            startIcon={<FaArrowLeft />}
            onClick={() => setShowAddCardForm(false)}
            sx={{ color: "primary.main", p: 0, minWidth: "auto", mr: 2 }}
          >
            Voltar
          </Button> */}
            <Typography sx={{ fontWeight: "bold" }}>Pagar com cartão</Typography>
          </Box>

          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={2}>
              <Grid size={12}>
                <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                  Tipo do cartão
                </Typography>
                <Box sx={{ display: "flex", gap: 3 }}>
                  <Controller
                    name="cardType"
                    control={control}
                    render={({ field }) => (
                      <>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={field.value === "credit"}
                              onChange={() => field.onChange("credit")}
                              sx={{ color: "primary.main" }}
                            />
                          }
                          label="Crédito"
                        />
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={field.value === "debit"}
                              onChange={() => field.onChange("debit")}
                              sx={{ color: "primary.main" }}
                            />
                          }
                          label="Débito"
                        />
                      </>
                    )}
                  />
                </Box>
              </Grid>
              {cardType === "credit" && (
                <Grid size={12}>
                  <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                    Número de parcelas
                  </Typography>
                  <FormControl fullWidth>
                    <Controller
                      name="installments"
                      control={control}
                      render={({ field }) => (
                        <Select
                          {...field}
                          error={!!errors.installments}
                          displayEmpty
                          sx={{
                            borderRadius: "12px",
                            "& .MuiSelect-select": {
                              color: "primary.main",
                            },
                          }}
                          onChange={(e) => {
                            field.onChange(e);
                            dispatch(setInstallments(Number(e.target.value)));
                          }}
                        >
                          {installmentOptions.map((option) => (
                            <MenuItem key={option} value={option.toString()}>
                              {option}x{" "}
                              {option === 1
                                ? "à vista"
                                : "de " +
                                  (totalPrice / 100 / option).toLocaleString("pt-BR", {
                                    style: "currency",
                                    currency: "BRL",
                                  })}
                            </MenuItem>
                          ))}
                        </Select>
                      )}
                    />
                  </FormControl>
                </Grid>
              )}
              <Grid size={12}>
                <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                  Nome no cartão
                </Typography>
                <CardRegisterField
                  fullWidth
                  {...register("holderName")}
                  error={!!errors.holderName}
                  helperText={errors.holderName?.message}
                  placeholder="Nome como impresso no cartão"
                />
              </Grid>

              <Grid size={12}>
                <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                  Número do cartão
                </Typography>
                <CardRegisterField
                  fullWidth
                  error={!!errors.cardNumber}
                  helperText={errors.cardNumber?.message}
                  placeholder={cardNumberMask.placeholder}
                  onChange={(e) => {
                    const { original } = cardNumberMask.handleChange(e.target.value);
                    setValue("cardNumber", original);
                  }}
                  value={cardNumberMask.maskedValue}
                />
              </Grid>

              <Grid size={6}>
                <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                  Data de validade
                </Typography>
                <CardRegisterField
                  fullWidth
                  {...register("expiryDate")}
                  error={!!errors.expiryDate}
                  helperText={errors.expiryDate?.message}
                  placeholder={cardDateMask.placeholder}
                  onChange={(e) => {
                    const { masked } = cardDateMask.handleChange(e.target.value);
                    setValue("expiryDate", masked);
                  }}
                  value={cardDateMask.maskedValue}
                />
              </Grid>

              <Grid size={6}>
                <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                  CVV
                </Typography>
                <CardRegisterField
                  fullWidth
                  {...register("cvv")}
                  error={!!errors.cvv}
                  helperText={errors.cvv?.message}
                  placeholder="123"
                  inputProps={{ maxLength: 4 }}
                />
              </Grid>

              <Grid size={12}>
                <Typography sx={{ fontWeight: "medium", mb: 1, color: "text.primary" }}>
                  Documento do titular
                </Typography>
                <CardRegisterField
                  fullWidth
                  {...register("holderDocument")}
                  error={!!errors.holderDocument}
                  helperText={errors.holderDocument?.message}
                  placeholder={cpfMask.placeholder}
                  onChange={(e) => {
                    const { masked } = cpfMask.handleChange(e.target.value);
                    setValue("holderDocument", masked);
                  }}
                  value={cpfMask.maskedValue}
                />
              </Grid>

              <Divider sx={{ width: "100%", my: 2, backgroundColor: "gray.200" }} />

              <Grid size={12}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  sx={{
                    py: 1,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontSize: "1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    cursor: isLoading ? "not-allowed" : "pointer",
                  }}
                  disabled={isLoading}
                >
                  <Icon
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                    }}
                  >
                    <FaCreditCard />
                  </Icon>
                  <Typography>{isLoading ? "Processando..." : "Finalizar compra"}</Typography>
                </Button>
              </Grid>
            </Grid>
          </form>
        </Box>
        <CardReviewModal snapshot={formSnapshot} />
      </>
    );
  }

  return (
    <>
      <Typography sx={{ fontWeight: "bold", mb: 1 }}>Selecione a forma de pagamento</Typography>
      {cards.map((card) => (
        <Grid
          key={card.id}
          container
          spacing={2}
          sx={{
            py: 2,
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid",
            borderColor: "divider",
            cursor: "pointer",
            "&:hover": {
              backgroundColor: "grey.50",
            },
          }}
        >
          <Grid
            size={5}
            sx={{
              px: 0,
            }}
          >
            <Box
              sx={{
                backgroundColor: "primary.main",
                color: "#fff",
                padding: "1rem",
                borderRadius: "8px",
                display: "flex",
                alignItems: "flex-start",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Icon>
                <FaCreditCard />
              </Icon>
              <Typography variant="body2">Cartão {card.brand}</Typography>
            </Box>
          </Grid>

          <Grid size={7}>
            <Typography variant="body1" sx={{ fontWeight: "bold", color: "primary.main" }}>
              Cartão {card.brand}
            </Typography>
            <Typography variant="body2">Cartão de Crédito com final {card.last4}</Typography>
          </Grid>
        </Grid>
      ))}
      <Grid
        container
        spacing={2}
        sx={{
          py: 2,
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          "&:hover": {
            backgroundColor: "grey.50",
          },
        }}
        onClick={() => setShowAddCardForm(true)}
      >
        <Grid
          size={5}
          sx={{
            px: 0,
          }}
        >
          <Box
            sx={{
              backgroundColor: (theme) => (theme.palette as CustomPalette).blue[400],
              color: "#fff",
              padding: "1rem",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              height: "2.5rem",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.5rem",
                height: "2.5rem",
                borderRadius: "8px",
                backgroundColor: (theme) => (theme.palette as CustomPalette).primary.main,
              }}
            >
              <Icon
                sx={{
                  fontSize: "1.8rem",
                  color: "white",
                }}
              >
                <FaPlus />
              </Icon>
            </Box>
          </Box>
        </Grid>

        <Grid size={7}>
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold", color: "primary.main", textDecoration: "underline" }}
          >
            Adicionar novo cartão
          </Typography>
        </Grid>
      </Grid>
    </>
  );
}

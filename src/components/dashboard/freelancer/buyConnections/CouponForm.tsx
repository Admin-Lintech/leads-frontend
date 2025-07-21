import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  FormControl,
  FormHelperText,
  FormLabel,
  Grid,
  InputAdornment,
  OutlinedInput,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";

const couponSchema = z.object({
  code: z.string().min(1, "O código do cupom é obrigatório"),
});

export type CouponFormData = z.infer<typeof couponSchema>;

export default function CouponForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CouponFormData>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      code: "",
    },
  });

  const onSubmit = async (data: CouponFormData) => {
    console.log("Cupom enviado:", data);

    await new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 2000);
    });
  };

  return (
    <>
      <FormLabel
        sx={{
          display: "block",
          marginBottom: "0.5rem",
          fontWeight: "bold",
        }}
      >
        Inserir Cupom
      </FormLabel>
      <Grid
        size={12}
        sx={{
          position: "relative",
        }}
      >
        <FormControl fullWidth>
          <OutlinedInput
            {...register("code")}
            error={!!errors.code}
            fullWidth
            placeholder="Digite o código do cupom"
            sx={{
              borderRadius: "8px",
              "& .MuiOutlinedInput-input": {
                padding: "0.8rem 1rem",
              },
            }}
            endAdornment={
              <InputAdornment position="end">
                <Button
                  variant="contained"
                  sx={{
                    borderRadius: "5px",
                    fontSize: "0.6rem",
                    fontWeight: "bold",
                  }}
                  onClick={handleSubmit(onSubmit)}
                >
                  {isSubmitting ? "Validando..." : "Adicionar"}
                </Button>
              </InputAdornment>
            }
          />
          {errors.code && <FormHelperText error>{errors.code.message}</FormHelperText>}
        </FormControl>
      </Grid>
    </>
  );
}

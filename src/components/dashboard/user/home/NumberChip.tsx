import { Box, Typography } from "@mui/material";

export default function NumberChip({ value }: { value: number }) {
  return (
    <Box
      sx={{
        borderRadius: "5px",
        backgroundColor: (theme) => theme.palette.blue[300],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "1.7rem",
        height: "1.7rem",
      }}
    >
      <Typography variant="body2" color="text.secondary" fontSize={"1.1rem"} fontWeight={"bold"}>
        {value}
      </Typography>
    </Box>
  );
}

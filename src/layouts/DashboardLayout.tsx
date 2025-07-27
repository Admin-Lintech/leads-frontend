import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import { Grid } from "@mui/material";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header isLoggedIn={true}></Header>
      <Grid
        container
        px={"5%"}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Grid py={4} size={12} sx={{ maxWidth: "1000px" }}>
          {children}
        </Grid>
      </Grid>
      <Footer></Footer>
    </>
  );
}

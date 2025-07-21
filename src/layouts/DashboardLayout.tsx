import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header isLoggedIn={true}></Header>
      {children}
      <Footer></Footer>
    </>
  );
}

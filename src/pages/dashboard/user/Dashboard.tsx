import DashboardLayout from "@/layouts/DashboardLayout";
import ProfileImage from "@/components/pages/dashboard/user/home/ProfileImage";
import NewOpportunities from "@/components/pages/dashboard/user/home/NewOpportunities";
import ProfilePerformance from "@/components/pages/dashboard/user/home/ProfilePerformance";
import HomeChart from "@/components/pages/dashboard/user/home/HomeChart";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <ProfileImage />
      <NewOpportunities />
      <ProfilePerformance />
      <HomeChart />
    </DashboardLayout>
  );
}

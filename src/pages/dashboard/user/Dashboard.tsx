import DashboardLayout from "@/layouts/DashboardLayout";
import ProfileImage from "@/components/dashboard/user/home/ProfileImage";
import NewOpportunities from "@/components/dashboard/user/home/NewOpportunities";
import ProfilePerformance from "@/components/dashboard/user/home/ProfilePerformance";
import HomeChart from "@/components/dashboard/user/home/HomeChart";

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

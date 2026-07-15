import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsGrid from "@/components/dashboard/StatsGrid";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentProjects from "@/components/dashboard/RecentProjects";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <WelcomeBanner />

      <StatsGrid />

      <div className="grid gap-6 lg:grid-cols-2">
        <RecentProjects />

        <QuickActions />
      </div>
    </div>
  );
}
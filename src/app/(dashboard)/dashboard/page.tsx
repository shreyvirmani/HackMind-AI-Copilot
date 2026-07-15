import Hero from "@/components/dashboard/Hero";
import PromptComposer from "@/components/dashboard/PromptComposer";
import QuickTemplates from "@/components/dashboard/QuickTemplates";
import RecentProjects from "@/components/dashboard/RecentProjects";


export default function DashboardPage() {

  return (

    <div className="space-y-10">


      <Hero />


      <PromptComposer />


      <QuickTemplates />


      <RecentProjects />


    </div>

  );
}
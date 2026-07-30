import Logo from "@/components/common/Logo";
import NavigationItem from "./NavigationItem";
import { navigation } from "@/config/navigation";
import PlanWidget from "@/components/billing/PlanWidget";

export default function Sidebar() {
  return (
    <aside
      className="
        fixed
        left-0
        top-0
        z-40
        hidden
        h-screen
        w-72
        border-r
        border-white/10
        bg-black/40
        backdrop-blur-xl
        lg:flex
        lg:flex-col
      "
    >
      {/* Logo */}
      <div className="p-6">
        <Logo />
      </div>

      {/* Plan Status */}
      <div className="px-4 pb-4">
        <PlanWidget />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4">
        {navigation.map((item) => (
          <NavigationItem
            key={item.href}
            title={item.title}
            href={item.href}
            icon={item.icon as any}
          />
        ))}
      </nav>
    </aside>
  );
}

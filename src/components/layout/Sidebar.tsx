import Logo from "@/components/common/Logo";
import NavigationItem from "./NavigationItem";

import { navigation } from "@/config/navigation";

import PlanWidget from "@/components/billing/PlanWidget";


export default function Sidebar() {

  return (

    <aside
      className="
        h-full
        w-72
        flex
        flex-col
        border-r
        border-white/10
        bg-black/40
        backdrop-blur-xl
      "
    >


      {/* Logo */}

      <div
        className="
          p-6
        "
      >

        <Logo />

      </div>




      {/* Plan Status */}

      <div
        className="
          px-4
          pb-4
        "
      >

        <PlanWidget />

      </div>




      {/* Navigation */}

      <nav
        className="
          flex-1
          space-y-2
          px-4
        "
      >

        {
          navigation.map((item) => (

            <NavigationItem

              key={item.href}

              title={item.title}

              href={item.href}

              icon={item.icon as any}

            />

          ))
        }


      </nav>


    </aside>

  );

}
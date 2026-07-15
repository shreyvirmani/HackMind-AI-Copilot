import Logo from "@/components/common/Logo";
import NavigationItem from "./NavigationItem";
import { navigation } from "@/config/navigation";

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


      {/* AI Status */}
      <div className="p-4">

        <div
          className="
            rounded-2xl
            border
            border-white/10
            bg-gradient-to-br
            from-blue-500/10
            to-purple-500/10
            p-4
          "
        >

          <div className="flex items-center gap-2">

            <div
              className="
                h-2
                w-2
                rounded-full
                bg-green-400
                animate-pulse
              "
            />

            <span className="text-sm text-white">
              AI Agents Online
            </span>

          </div>


          <p
            className="
              mt-2
              text-xs
              leading-relaxed
              text-zinc-400
            "
          >
            HackMind Copilot is ready to help you build your next project.
          </p>

        </div>

      </div>

    </aside>
  );
}
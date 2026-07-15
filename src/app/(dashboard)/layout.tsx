import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div
      className="
        min-h-screen
        bg-[#050505]
        text-white
      "
    >

      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          fixed
          inset-0
          -z-10
          overflow-hidden
        "
      >

        <div
          className="
            absolute
            left-[20%]
            top-[-10%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-blue-600/20
            blur-[120px]
          "
        />


        <div
          className="
            absolute
            right-[10%]
            top-[30%]
            h-[400px]
            w-[400px]
            rounded-full
            bg-purple-600/20
            blur-[120px]
          "
        />

      </div>



      <Sidebar />


      <main
        className="
          lg:pl-72
        "
      >

        <Navbar />


        <section
          className="
            px-6
            py-8
            lg:px-10
          "
        >

          {children}

        </section>


      </main>


    </div>
  );
}
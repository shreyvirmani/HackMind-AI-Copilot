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



      {/* Background Effects */}

      <div
        className="
          pointer-events-none
          fixed
          inset-0
          -z-10
          overflow-hidden
        "
      >


        {/* Blue Glow */}

        <div
          className="
            absolute
            left-[15%]
            top-[-15%]
            h-[600px]
            w-[600px]
            rounded-full
            bg-blue-600/15
            blur-[140px]
          "
        />



        {/* Purple Glow */}

        <div
          className="
            absolute
            right-[5%]
            top-[25%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-purple-600/15
            blur-[140px]
          "
        />



        {/* Cyan Glow */}

        <div
          className="
            absolute
            bottom-[-10%]
            left-[40%]
            h-[350px]
            w-[350px]
            rounded-full
            bg-cyan-500/10
            blur-[120px]
          "
        />


      </div>






      {/* Sidebar */}

      <Sidebar />







      {/* Main Application Area */}

      <main
        className="
          min-h-screen
          lg:pl-72
        "
      >



        {/* Top Navbar */}

        <Navbar />






        {/* Page Content */}

        <section
          className="
            mx-auto
            w-full
            max-w-[1600px]
            px-5
            py-8
            sm:px-8
            lg:px-10
          "
        >

          {children}

        </section>



      </main>



    </div>

  );

}
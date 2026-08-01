"use client";

import { useState } from "react";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";

import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const [mobileSidebarOpen, setMobileSidebarOpen] =
    useState(false);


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



      {/* Desktop Sidebar */}

      <div
        className="
          hidden
          lg:block
        "
      >

        <div
          className="
            fixed
            left-0
            top-0
            z-40
            h-screen
            w-72
          "
        >

          <Sidebar />

        </div>

      </div>




      {/* Mobile Sidebar Drawer */}

      <Sheet
        open={mobileSidebarOpen}
        onOpenChange={setMobileSidebarOpen}
      >

        <SheetContent
          side="left"
          showCloseButton={false}
          className="
            w-72
            border-r
            border-white/10
            bg-[#050505]
            p-0
          "
        >

          <Sidebar />

        </SheetContent>

      </Sheet>




      {/* Main Application */}

      <main
        className="
          min-h-screen
          lg:pl-72
        "
      >

        <Navbar
          onMenuClick={() =>
            setMobileSidebarOpen(true)
          }
        />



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
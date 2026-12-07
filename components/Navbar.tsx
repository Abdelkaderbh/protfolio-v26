import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconUser,
  IconHeartHandshake,
  IconBriefcase,
  IconMail,
} from "@tabler/icons-react";

const Navbar = () => {
  const navItems = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-emerald-200" />
      ),
      href: "#home",
    },
    {
      title: "Services",
      icon: (
        <IconHeartHandshake className="h-full w-full text-emerald-200" />
      ),
      href: "#services",
    },
    {
      title: "About",
      icon: (
        <IconUser className="h-full w-full text-emerald-200" />
      ),
      href: "#about",
    },
    {
      title: "Projects",
      icon: (
        <IconBriefcase className="h-full w-full text-emerald-200" />
      ),
      href: "#projects",
    },
    {
      title: "Contact",
      icon: (
        <IconMail className="h-full w-full text-emerald-200" />
      ),
      href: "#contact",
    },
  ];

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
    >
      <FloatingDock
        items={navItems}
        desktopClassName="border border-emerald-100/10 bg-[#0b1110]/80 shadow-[0_12px_42px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        mobileClassName="rounded-full border border-emerald-100/15 bg-[#0b1110]/85 p-1 shadow-[0_12px_42px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      />
    </nav>
  );
};

export default Navbar;

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gift,
  Users,
  FileText,
  BarChart2,
  Settings,
  LogOut,
  Menu,
  X,
  Gift as GiftIcon,
  RotateCw,
  Award,
  Megaphone,
  ClipboardList,
  MessageSquareText,
  Trophy,
  Zap,
  FileText as FileTextIcon,
} from "lucide-react";

const navItems = [
  {
    name: "Giveaway ",
    href: "/giveaway",
    icon: <GiftIcon size={20} />,
  },
  {
    name: "Daily Spin ",
    href: "/daily-spin",
    icon: <RotateCw size={20} />,
  },
  {
    name: "Rewards ",
    href: "/rewards",
    icon: <Award size={20} />,
  },
  {
    name: "Announcement ",
    href: "/announcements",
    icon: <Megaphone size={20} />,
  },
  {
    name: "Tasks ",
    href: "/tasks",
    icon: <ClipboardList size={20} />,
  },
  {
    name: "Suggestion ",
    href: "/suggestions",
    icon: <MessageSquareText size={20} />,
  },
  {
    name: "Tip Leaderboard ",
    href: "/tip-leaderboard",
    icon: <Trophy size={20} />,
  },
  {
    name: "PowerUps ",
    href: "/powerups",
    icon: <Zap size={20} />,
  },
  {
    name: "Terms And Conditions",
    href: "/terms",
    icon: <FileTextIcon size={20} />,
  },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  // Mobile view - bottom navbar
  const mobileNav = (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 lg:hidden z-50 w-[screen] overflow-auto">
      <div className="flex justify-around py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
                isActive ? "text-indigo-400" : "text-gray-400 hover:text-white"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs mt-1">
                {item.name.trim().split(" ")[0]}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );

  // Desktop view - sidebar
  const desktopSidebar = (
    <>
      <aside
        className={`fixed top-0 left-0 h-full bg-black shadow-lg transform border-r-blue-700 border-r-2 ${
          isOpen ? "translate-x-0 w-64" : "w-[5%] hover:w-[20%] z-50"
        } transition-all duration-300 ease-in-out hidden lg:block`}
        onMouseEnter={() => !isOpen && setIsHovered(true)}
        onMouseLeave={() => !isOpen && setIsHovered(false)}
      >
        <div className="flex flex-col h-screen overflow-hidden">
          {/* Logo - Only show when expanded */}
          <div
            className={`flex items-center justify-center h-16 transition-all duration-300 ${
              isHovered || isOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            <h1 className="text-xl font-bold text-indigo-600 whitespace-nowrap">
              KG VIP Admin
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-1 overflow-y-auto">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? "text-indigo-400 font-medium"
                          : "text-gray-400 hover:text-white hover:bg-gray-800"
                      } group`}
                    >
                      <span className="shrink-0">{item.icon}</span>
                      <span
                        className={`ml-3 whitespace-nowrap transition-opacity duration-200 ${
                          isHovered || isOpen
                            ? "opacity-100"
                            : "opacity-0 w-0 overflow-hidden pointer-events-none"
                        }`}
                      >
                        {item.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
      <div className="lg:pl-[5%] lg:hover:pl-[20%] transition-all duration-300">
        {/* This will push the main content */}
      </div>
    </>
  );

  return (
    <>
      {mobileNav}
      {desktopSidebar}
    </>
  );
}

export default Sidebar;

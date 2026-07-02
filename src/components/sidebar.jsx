import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Globe,
  AtSign,
  Folder,
  Mail,
  MessageSquare,
  Calendar,
  Type,
  ChevronRight,
  Contact,
  CircleUser,
  CheckCircle2,
  LayoutTemplate,
  Grip,
} from "lucide-react";
import { useTheme } from "./Theme";

const navSections = [
  {
    title: "Dashboards",
    items: [
      { icon: ShoppingBag, label: "E-Commerce",  },
      { icon: Contact, label: "CRM" },
      { icon: Globe, label: "Analytics" },
      {
        icon: LayoutTemplate,
        label: "Project Management",
        rotateIcon: true,
      },
      { icon: AtSign, label: "Email Marketing" },
    ],
  },
  {
    title: "Application Views",
    items: [
      { icon: CircleUser, label: "User", hasArrow: true },
      { icon: Folder, label: "File Manager" },
      { icon: Contact, label: "Contacts", isTeal: true },
      { icon: Mail, label: "Mail" },
      { icon: MessageSquare, label: "Messages" },
      { icon: CheckCircle2, label: "Todo Lists" },
      { icon: Calendar, label: "Calendar" },
    ],
  },
  {
    title: "Miscellaneous",
    items: [
      { icon: LayoutTemplate, label: "Sample Pages", hasArrow: true },
      { icon: Type, label: "Content", hasArrow: true },
    ],
  },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const { theme } = useTheme();

  return (
    <div className="relative w-12  shrink-0 h-full z-50">
      <motion.aside
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        animate={{
          width: isOpen ? "11.5rem" : "3rem",
          backdropFilter: isOpen ? "blur(80px)" : "blur(0px)",
        }}
        transition={{
          width: {
            type: "spring",
            stiffness: 320,
            damping: 32,
          },
          backdropFilter: {
            duration: 0.2,
          },
        }}
        className={`
          absolute top-0 left-0
          h-full overflow-hidden whitespace-nowrap
          flex flex-col
          backdrop-blur-2xl
          border-r border-white/20 dark:border-white/10
          shadow-[12px_0_40px_rgba(0,0,0,.08)]
          ${
            theme === "dark"
  ? "bg-[#021843]/35"
  : "bg-[#edf7f7]"
          }
          `}
      >
        <div className="flex items-center gap-3 pl-3 pt-6 pb-8">
          <Grip
            className="h-5 w-5 shrink-0 text-emerald-500"
            strokeWidth={2.5}
          />

          <motion.span
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.15 }}
            className="text-[14px] font-bold bg-linear-to-r from-sky-800 via-teal-500 to-emerald-500 bg-clip-text text-transparent"
          >
            Linear Admin
          </motion.span>
        </div>

        <nav className="flex-1 overflow-y-auto  pb-4 space-y-6">
          {navSections.map((section) => (
            <div key={section.title}>
              <motion.p
                animate={{
                  opacity: isOpen ? 1 : 0,
                  height: isOpen ? "auto" : 0,
                }}
                transition={{ duration: 0.15 }}
                className={`mb-2 px-4 text-[8px] font-medium uppercase tracking-wider text-slate-400`}
               
              >
                {section.title}
              </motion.p>

              <ul className="space-y-1 pl-4">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.label}>
                      <a
                        href="#"
                        className={[
                          "group flex items-center rounded-full transition-all duration-200",

                          isOpen
                            ? "gap-3 px-4 py-2 justify-start"
                            : "justify-center w-10 h-10 mx-auto",

                          item.isPill
                            ? theme === "dark"
                              ? "bg-[#00407A] text-white shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                              : "bg-white text-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                            : item.isTeal
                              ? "text-teal-500"
                              : theme === "dark"
                                ? "text-slate-300 hover:bg-white/5"
                                : "text-slate-700 hover:bg-white/50",
                        ].join(" ")}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${theme === "dark" ? "text-slate-200" : "text-[#1d4268]"
                            } ${item.rotateIcon ? "rotate-90" : ""}`}

                        />

<motion.span
  animate={{
    opacity: isOpen ? 1 : 0,
    x: isOpen ? 0 : -8,
    width: isOpen ? "auto" : 0,
  }}
  transition={{ duration: 0.12 }}
  className={`flex-1 overflow-hidden text-[12px] font-medium ${
    theme === "dark"
      ? "text-slate-200"
      : "text-[#1d4268]"
  }`}
>
  {item.label}
</motion.span>

                        {item.hasArrow && (
  <motion.span
    animate={{
      opacity: isOpen ? 1 : 0,
      x: isOpen ? 0 : -8,
      width: isOpen ? "auto" : 0,
    }}
    transition={{ duration: 0.12 }}
    className="overflow-hidden"
  >
    <ChevronRight className="h-4 w-4 text-slate-400" />
  </motion.span>
)}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </motion.aside>
    </div>
  );
}
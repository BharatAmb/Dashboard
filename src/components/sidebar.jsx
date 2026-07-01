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

const navSections = [
  {
    title: "Dashboards",
    items: [
      { icon: ShoppingBag, label: "E-Commerce", isPill: true },
      { icon: Contact, label: "CRM" },
      { icon: Globe, label: "Analytics" },
      { icon: LayoutTemplate, label: "Project Management", rotateIcon: true },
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

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="relative w-20 shrink-0 h-full z-50">
      <motion.aside
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        animate={{ width: isOpen ? "16.5rem" : "5rem" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        
        className="absolute top-0 left-0 h-full bg-white/30 backdrop-blur-xl border border-white/40 flex flex-col whitespace-nowrap shadow-[8px_0_32px_rgba(0,0,0,0.03)] rounded-2xl overflow-hidden"
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-5 pt-6 pb-8">
          <Grip className="h-6 w-6 shrink-0 text-emerald-600" strokeWidth={2.5} />
          <motion.span
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.15 }}
            className="text-xl font-bold bg-gradient-to-r from-sky-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent"
          >
            Linear Admin
          </motion.span>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-6">
          {navSections.map((section) => (
            <div key={section.title}>
              <motion.p
                animate={{ opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.15 }}
                className="px-4 mb-2 text-xs font-medium uppercase tracking-wider text-slate-400"
              >
                {section.title}
              </motion.p>

              <ul className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.label}>
                      <a
                        href="#"
                        className={[
                          "group flex items-center gap-3 px-4 py-2.5 rounded-full transition-colors",
                          item.isPill
                            ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)] text-slate-800"
                            : item.isTeal
                            ? "text-teal-500"
                            : "text-slate-700 hover:bg-white/50",
                        ].join(" ")}
                      >
                        <Icon
                          className={[
                            "h-5 w-5 shrink-0",
                            item.rotateIcon ? "rotate-90" : "",
                          ].join(" ")}
                          strokeWidth={1.75}
                        />

                        <motion.span
                          animate={{ opacity: isOpen ? 1 : 0 }}
                          transition={{ duration: 0.15 }}
                          className="flex-1 text-[15px] font-medium"
                        >
                          {item.label}
                        </motion.span>

                        {item.hasArrow && (
                          <motion.span
                            animate={{ opacity: isOpen ? 1 : 0 }}
                            transition={{ duration: 0.15 }}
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
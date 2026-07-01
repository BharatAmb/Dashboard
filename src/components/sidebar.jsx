import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <motion.aside
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            animate={{ width: isOpen ? "16rem" : "4.5rem" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="h-screen bg-[#e2f1f8]/40 backdrop-blur-xl border-r border-white/40 flex flex-col whitespace-nowrap z-10 shadow-[8px_0_32px_rgba(0,0,0,0.03)] overflow-hidden"
        >
            {/* Brand Section */}
            <div
                className={`flex items-center pt-8 pb-6 transition-all duration-300 ${
                    isOpen ? "justify-start gap-3 px-6" : "justify-center px-0"
                }`}
            >
                <Grip className="h-7 w-7 shrink-0 text-emerald-600" strokeWidth={2.5} />
                <AnimatePresence>
                    {isOpen && (
                        <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden whitespace-nowrap text-xl font-bold bg-gradient-to-r from-sky-800 via-teal-700 to-emerald-600 bg-clip-text text-transparent"
                        >
                            Linear Admin
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto w-full space-y-8 pb-8 scrollbar-hide">
                {navSections.map((section) => (
                    <div key={section.title} className="flex flex-col">
                        
                        {/* Section Header with Ellipsis logic */}
                        <div
                            className={`flex items-center mb-2 text-[13px] font-semibold text-slate-400/90 tracking-wide transition-all duration-300 ${
                                isOpen ? "px-6 justify-start" : "px-0 justify-center"
                            }`}
                        >
                            {isOpen ? section.title : "..."}
                        </div>

                        {/* List Items */}
                        <ul className="space-y-1 justify-center bg-red">
                            {section.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <li key={item.label}>
                                        <a
                                            href="#"
                                            className={`group flex items-center transition-all duration-200 rounded-xl ${
                                                isOpen
                                                    ? "gap-4 px-3 py-2.5 w-full"
                                                    : "justify-center mx-auto h-11 w-11"
                                            } ${
                                                item.isPill
                                                    ? "bg-white/70 shadow-[0_2px_10px_rgba(0,0,0,0.04)] text-[#1e3a5f]"
                                                    : item.isTeal
                                                    ? "text-teal-600 hover:bg-white/40"
                                                    : "text-[#1e3a5f]/80 hover:bg-white/40"
                                            }`}
                                        >
                                            <Icon
                                                className={`h-[1.15rem] w-[1.15rem] shrink-0 ${
                                                    item.rotateIcon ? "rotate-90" : ""
                                                }`}
                                                strokeWidth={1.75}
                                            />
                                            
                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        transition={{ duration: 0.15 }}
                                                        className="flex flex-1 items-center justify-between overflow-hidden"
                                                    >
                                                        <span className="text-[14.5px] font-medium tracking-wide">
                                                            {item.label}
                                                        </span>
                                                        {item.hasArrow && (
                                                            <ChevronRight className="h-4 w-4 text-slate-400/70" />
                                                        )}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </motion.aside>
    );
}
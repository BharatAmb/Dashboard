import { Search, Bell, CheckCircle, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "./Theme";

export default function RightStrip() {

  const { theme, toggle } = useTheme();
const isDark = theme === "dark";
  return (
    <aside
  className={`w-16 shrink-0 flex flex-col items-center py-4 gap-8 border-l ${
    isDark
      ? "bg-[#021843] border-white/10"
      : "bg-white/20 border-white/40"
  }`}
>
      <div>
        <img
          src="https://i.pravatar.cc/80?u=me"
          alt="User Profile"
          className="w-7 h-7 rounded-full object-cover ring-2 ring-white/70 dark:ring-white/10"
        />
      </div>

      <button className="w-7 h-7  rounded-full overflow-hidden border border-white/60 dark:border-white/10">
        <img
          src="https://flagcdn.com/w40/gb.png"
          alt="English"
          className="w-full h-full object-fill"
        />
      </button>

      <nav className="flex flex-col gap-4 text-slate-500 dark:text-slate-300">
        <button aria-label="Search" className=" hover:bg-white p-2 rounded-md cursor-pointer transition-colors">
          <Search size={18} />
        </button>
        <button aria-label="Notifications" className=" hover:bg-white p-2 rounded-md cursor-pointer transition-colors">
          <Bell size={18} />
        </button>
        <button aria-label="Tasks" className=" hover:bg-white p-2 rounded-md cursor-pointer transition-colors">
          <CheckCircle size={18} />
        </button>
        <motion.button
  onClick={toggle}
  whileTap={{ scale: 0.9, rotate: 20 }}
  aria-label="Toggle Theme"
  className="hover:bg-white cursor-pointer dark:hover:bg-white/10 p-2 rounded-md transition-colors"
>
  {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
</motion.button>
      </nav>
    </aside>
  );
}

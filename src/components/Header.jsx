import {
  Info,
  Settings,
  Plus,
  Search,
  CircleEllipsis,
} from "lucide-react";
import { useTheme } from "./Theme";

export default function Header() {
  const { theme } = useTheme();

  return (
    <header
      className={`h-17.5 w-full flex items-center justify-between px-6 border-b ${
        theme === "dark"
          ? "border-white/10"
          : "border-white/40"
      }`}
    >
      <div className="flex items-center gap-8">
        <div
          className={`text-[13px] font-semibold ${
            theme === "dark"
              ? "text-slate-200"
              : "text-[#1d4268]"
          }`}
        >
          Contacts
        </div>

        <div className="relative w-96">
          <Search
            className={`absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 pointer-events-none z-10 ${
              theme === "dark"
                ? "text-slate-300"
                : "text-[#1d4268]"
            }`}
          />

          <input
            type="text"
            placeholder="Search Contacts..."
            className={`w-full h-11 rounded-full border pl-10 pr-3 text-sm outline-none transition-colors ${
              theme === "dark"
                ? "bg-[#003163]/40 border-white/10 text-slate-200 placeholder:text-slate-400"
                : "bg-white/40 border-white text-[#1d4268] placeholder:text-[#1d4268]/60"
            }`}
          />

          <div
            className={`absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-medium pointer-events-none ${
              theme === "dark"
                ? "text-slate-400"
                : "text-[#1d4268]"
            }`}
          >
            ⌘K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          className={`transition-colors ${
            theme === "dark"
              ? "text-slate-400 hover:text-slate-200"
              : "text-[#1d4268] hover:text-slate-700"
          }`}
        >
          <Info className="h-4 w-4" />
        </button>

        <button
          className={`transition-colors ${
            theme === "dark"
              ? "text-slate-400 hover:text-slate-200"
              : "text-[#1d4268] hover:text-slate-700"
          }`}
        >
          <Settings className="h-4 w-4" />
        </button>

        <button
          className={`transition-colors ${
            theme === "dark"
              ? "text-slate-400 hover:text-slate-200"
              : "text-[#1d4268] hover:text-slate-700"
          }`}
        >
          <CircleEllipsis className="h-4 w-4" />
        </button>

        <button
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-medium border transition-colors ${
            theme === "dark"
              ? "bg-[#003163] text-slate-200 border-white/10 hover:bg-[#003d78]"
              : "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100"
          }`}
        >
          <Plus className="h-4 w-4" />
          Create Contact
        </button>
      </div>
    </header>
  );
}
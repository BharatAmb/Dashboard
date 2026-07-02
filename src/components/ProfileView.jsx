import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  FileText,
  Clipboard,
  MinusCircle,
  SquarePen,
} from "lucide-react";
import { useTheme } from "./Theme";

export default function ProfileView({ contact }) {
  const { theme } = useTheme();

  // Theme-aware colors
  const textColor = theme === "dark" ? "text-slate-100" : "text-[#1d4268]";
  const mutedColor = theme === "dark" ? "text-slate-400" : "text-[#6a95b9]";
  const bgColor = theme === "dark" ? "bg-[#003163]/40" : "bg-[#e3eeef]";
  const borderColor = theme === "dark" ? "border-white/5" : "border-white/60";

  const info = [
    { icon: Smartphone, label: "Mobile Phone", value: contact.mobile || "—" },
    { icon: Phone, label: "Home Phone", value: contact.home || "—" },
    { icon: Mail, label: "Email Address", value: contact.email },
    { icon: MessageSquare, label: "Message", value: contact.message || "—" },
    { icon: MapPin, label: "Address", value: contact.address || "—" },
    { icon: FileText, label: "Notes", value: contact.notes || "—" },
  ];

  return (
    <aside className="w-xl shrink-0 px-8 ">
      <AnimatePresence mode="wait">
        <motion.div
          key={contact.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4 pt-3 text-sm">
          <button
  className={`flex items-center gap-1.5 text-[12px] p-2 rounded-md cursor-pointer transition-colors ${
    theme === "dark"
      ? "text-slate-400 hover:bg-[#003163] hover:text-slate-200"
      : "text-[#1d4268] hover:bg-[#dceae9] hover:text-slate-700"
  }`}
>
  <SquarePen className="h-3.5 w-3.5" />
  Update
</button>

<button
  className={`flex items-center gap-1.5 text-[12px] p-2 rounded-md cursor-pointer transition-colors ${
    theme === "dark"
      ? "text-slate-400 hover:bg-[#003163] hover:text-slate-200"
      : "text-[#1d4268] hover:bg-[#dceae9] hover:text-slate-700"
  }`}
>
  <MinusCircle className="h-3.5 w-3.5" />
  Delete
</button>
          </div>

          {/* Header Card */}
          <div className={`p-2 mt-7 overflow-y-scroll h-screen rounded-md ${theme === "dark" ? "bg-white/5" : "bg-[#fdfdfd]"}`}>
            <div className={`rounded-md border p-5 flex flex-col items-center text-center shadow-sm ${bgColor} ${borderColor}`}>
              {contact.avatar ? (
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className="h-28 w-28 rounded-full object-cover ring-4 ring-white/70 dark:ring-white/10"
                />
              ) : (
                <div className={`h-28 w-28 rounded-full flex items-center justify-center text-white text-3xl font-bold ${contact.color || "bg-slate-400"}`}>
                  {contact.name.charAt(0)}
                </div>
              )}

              <h3 className={`mt-5 text-[13px] font-semibold ${textColor}`}>
                {contact.name}
              </h3>
              <p className={`mt-1 text-xs ${theme === "dark" ? "text-slate-300" : "text-[#1d4268]"}`}>
                {contact.title}
              </p>
            </div>

            {/* Info List */}
            <div className="mt-4 space-y-2">
              {info.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="group flex items-center gap-4 px-4 py-3  transition-colors">
                    <div className={`h-10 w-12 rounded-full flex items-center justify-center border ${bgColor} ${borderColor} ${theme === "dark" ? "text-slate-300" : "text-slate-500"}`}>
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className={`flex justify-between w-full items-center min-w-0 border-b pb-3 ${theme === "dark" ? "border-slate-700" : "border-[#6a95b9]/20"}`}>
                      <div>
                        <p className={`text-xs font-normal ${mutedColor}`}>{item.label}</p>
                        <p className={`text-[13px] font-medium truncate ${textColor}`}>{item.value}</p>
                      </div>
                      <button className={`p-1.5 rounded-md cursor-pointer transition-colors ${theme === "dark" ? "text-slate-400 hover:text-slate-200" : "text-[#1d4268] hover:bg-[#e3eeef]"}`}>
                        <Clipboard className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </aside>
  );
}
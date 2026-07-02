import { motion } from "framer-motion";
import {
  Contact,
  Heart,
  Clock,
  Copy,
  Trash2,
  Folder,
  Download,
  Upload,
  Printer,
  ArrowDownUp,
} from "lucide-react";
import { useTheme } from "./Theme";


export const contactsData = [
  { id: 1, name: "Andre Allison", email: "andre-allison@allison.hn", avatar: "https://i.pravatar.cc/150?u=andre", title: "Investor Implementation Analyst, Harvey Inc", mobile: "303-570-0941", home: "543-769-0002", message: "@andreallison", address: "866 Romrog Way, Curtis, 69025, Nebraska", notes: "Nulla vitae elit libero, a pharetra augue." },
  { id: 2, name: "Allion Murphy", email: "allion-murphy@aool.com", avatar: "https://i.pravatar.cc/150?u=allion", title: "Social Media Manager, Voot and Voxy Inc.", mobile: "212-692-6590", home: "212-692-6591", message: "@allionmurphy", address: "22 Broadway, New York, NY 10004", notes: "Loves design systems." },
  { id: 3, name: "Ann Skinner", email: "ann-skinner@shotmail.com", color: "bg-[#f08b33]", title: "Product Designer", mobile: "415-555-0132", home: "415-555-0133", message: "@annskinner" },
  { id: 4, name: "Brandon Leonard", email: "brandon-leonard@aahoo.com", color: "bg-[#2cbca3]", title: "Engineering Lead, Aahoo", mobile: "646-555-0189", home: "646-555-0190", message: "@brandonleo" },
  { id: 5, name: "Boris Ramirez", email: "boris-ramiraz@aahoo.com", avatar: "https://i.pravatar.cc/150?u=boris", title: "Data Analyst", mobile: "917-555-0121", home: "917-555-0122", message: "@borisr" },
  { id: 6, name: "Carmen Erickson", email: "carmen-erickson@aool.com", avatar: "https://i.pravatar.cc/150?u=carmen", title: "Marketing Director", mobile: "718-555-0155", home: "718-555-0156", message: "@carmene" },
  { id: 7, name: "Carroll Hunt", email: "carroll-hunt@hunt.hn", avatar: "https://i.pravatar.cc/150?u=carroll", title: "Sales Lead", mobile: "305-555-0198", home: "305-555-0199", message: "@carrollh" },
  { id: 8, name: "Ellen Boone", email: "ellen-boone@amail.com", color: "bg-[#4585f4]", title: "Software Engineer", mobile: "202-555-0143", home: "202-555-0144", message: "@ellenb" },
  { id: 9, name: "Elbert Elliott", email: "elbert-elliott@liive.com", avatar: "https://i.pravatar.cc/150?u=elbert", title: "Support Manager", mobile: "213-555-0167", home: "213-555-0168", message: "@elberte" },
  { id: 10, name: "Emanuel Owens", email: "emanuel-owens@hiive.com", color: "bg-[#08c0c9]", title: "Backend Developer", mobile: "310-555-0176", home: "310-555-0177", message: "@emanuelo" },
];

const groups = [
  { name: "Most Important", color: "text-emerald-500" },
  { name: "Work", color: "text-amber-500" },
  { name: "Family", color: "text-blue-500" },
  { name: "Projects", color: "text-red-400" },
  { name: "Recent Leads", color: "text-fuchsia-500" },
];

const myContactsLinks = [
  { icon: Contact, label: "All Contacts", },
  { icon: Heart, label: "Favorites" },
  { icon: Clock, label: "Frequently Contacted" },
  { icon: Copy, label: "Duplicates" },
  { icon: Trash2, label: "Deleted Contacts" },
];

const actions = [
  { icon: Download, label: "Import" },
  { icon: Upload, label: "Export" },
  { icon: Printer, label: "Print" },
];



export default function MainContent({ selectedId, onSelect }) {

  const { theme } = useTheme();

  const textColor = theme === "dark" ? "text-slate-300" : "text-slate-700";
  const mutedColor = theme === "dark" ? "text-slate-500" : "text-slate-400";

  return (
    <div className="flex w-full  overflow-hidden">
      {/* My Contacts Sidebar */}
      <aside className="w-60 shrink-0 p-3 overflow-y-auto space-y-8 border-r border-white/40 dark:border-white/5">
  <section>
    <p className="text-[10px] pl-3 font-medium text-[#81a6c2] dark:text-slate-500 mb-1">
      My Contacts
    </p>
    <ul className="space-y-1">
      {myContactsLinks.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.label}>
            <a
              href="#"
              className={[
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                link.active
                  ? theme === "dark"
                    ? "bg-[#003163] text-slate-200 shadow-sm"
                    : "bg-[#d5e7e9] text-[#1d4268] shadow-sm"
                  : theme === "dark"
                    ? "text-slate-400 hover:bg-[#003163]"
                    : "text-[#1d4268] hover:bg-white/50",
              ].join(" ")}>
              <Icon className={`h-4 w-4 ${textColor}`} />
              <span className={`font-medium text-[13px] ${textColor}`}>{link.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  </section>

  <section>
    <p className="text-[10px] pl-3 font-medium text-[#81a6c2] dark:text-slate-500 mb-1">
      Groups
    </p>
    <ul className="space-y-1">
      {groups.map((g) => (
        <li key={g.name}>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-[#1d4268] dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/5 transition-colors"
          >
            <Folder className={`h-4 w-4 ${g.color}`} fill="currentColor" fillOpacity={0.15}  />
            <span className={`font-medium text-[13px] ${textColor}`}>{g.name}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>

  <section>
    <p className="text-[10px] pl-3 font-medium text-[#81a6c2] dark:text-slate-500 mb-1">
      Actions
    </p>
    <ul className="space-y-1">
      {actions.map((a) => {
        const Icon = a.icon;
        return (
          <li key={a.label}>
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-[#1d4268] dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/5 transition-colors"
            >
              <Icon className={`h-4 w-4 ${textColor}`} />
              <span className={`font-medium text-[13px] ${textColor}`}>{a.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  </section>
</aside>

      {/* Contacts List */}
      <div className="flex-1 w-60 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-3">
          <h2 className={`text-[13px] font-medium ${textColor}`}>All Contacts</h2>
          <ArrowDownUp className={`h-4 w-4 ${mutedColor}`} />
        </div>

        <ul className="flex-1 w-full overflow-y-auto pb-6 space-y-1">
          {contactsData.map((c) => {
            const isSelected = c.id === selectedId;
            return (
              <motion.li key={c.id} whileHover={{ scale: 1.005 }} whileTap={{ scale: 0.995 }}>
                <button
                  onClick={() => onSelect(c.id)}
                  className={`w-full cursor-pointer flex items-center gap-4 px-4 py-3 rounded-md transition-colors text-left ${
                    isSelected
    ? theme === "dark"
      ? "bg-[#003163]/70"
      : "bg-[#dceae9]"
    : theme === "dark"
      ? "hover:bg-[#003163]"
      : "hover:bg-[#dceae9]"
}`}
                >
                  {c.avatar ? (
                    <img src={c.avatar} alt={c.name} className="h-8 w-8 rounded-full object-cover" />
                  ) : (
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white font-normal ${c.color ?? "bg-slate-400"}`}>
                      {c.name.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-[13px] font-medium truncate ${textColor}`}>{c.name}</p>
                    <p className={`text-[11px] truncate ${mutedColor}`}>{c.email}</p>
                  </div>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
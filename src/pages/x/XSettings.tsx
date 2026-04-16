import { XLayout } from "@/components/x/XLayout";
import { ArrowLeft, ChevronRight, User, Lock, Bell, Palette, BadgeCheck, Shield, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

const settingsSections = [
  { icon: User, label: "Your account", description: "See information about your account, download an archive of your data, or learn about your account deactivation options." },
  { icon: Lock, label: "Security and account access", description: "Manage your account's security and keep track of your account's usage." },
  { icon: Bell, label: "Notifications", description: "Select the kinds of notifications you get about your activities and interests." },
  { icon: Palette, label: "Accessibility, display, and languages", description: "Manage how content is displayed to you." },
  { icon: BadgeCheck, label: "Request verification", description: "Apply for a verification badge. Blue, Gold, Gray, or Affiliate." },
  { icon: Shield, label: "Privacy and safety", description: "Manage what information you see and share." },
  { icon: HelpCircle, label: "Help Center", description: "Get help with MineTweet and learn more about how it works." },
];

export default function XSettings() {
  return (
    <XLayout>
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 border-b border-gray-200">
        <div className="flex items-center gap-6 px-4 py-3">
          <Link to="/x" className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-900" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Settings</h1>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Search settings"
            className="w-full bg-gray-100 rounded-full py-3 pl-4 pr-4 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {settingsSections.map((section) => (
        <div
          key={section.label}
          className="flex items-center gap-4 px-4 py-4 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100"
        >
          <section.icon className="w-5 h-5 text-gray-500 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">{section.label}</p>
            <p className="text-xs text-gray-500 mt-0.5">{section.description}</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
        </div>
      ))}
    </XLayout>
  );
}

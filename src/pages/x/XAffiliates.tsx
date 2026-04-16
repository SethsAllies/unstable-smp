import { XLayout } from "@/components/x/XLayout";
import { ArrowLeft, Link as LinkIcon, Users, DollarSign, MousePointerClick, TrendingUp, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const stats = [
  { label: "Total Clicks", value: "1,284", icon: MousePointerClick, color: "text-blue-500 bg-blue-50" },
  { label: "Sign-ups", value: "156", icon: Users, color: "text-green-500 bg-green-50" },
  { label: "Earnings", value: "$45.20", icon: DollarSign, color: "text-yellow-500 bg-yellow-50" },
  { label: "Conversion", value: "12.1%", icon: TrendingUp, color: "text-purple-500 bg-purple-50" },
];

const affiliateOrgs = [
  { name: "CraftStudios", status: "Active", earnings: "$32.00", referrals: 42 },
  { name: "GameHub", status: "Pending", earnings: "$0.00", referrals: 0 },
  { name: "PixelNetwork", status: "Active", earnings: "$13.20", referrals: 18 },
];

export default function XAffiliates() {
  return (
    <XLayout>
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 border-b border-gray-200">
        <div className="flex items-center gap-6 px-4 py-3">
          <Link to="/x" className="p-2 rounded-full hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-900" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Affiliate Dashboard</h1>
        </div>
      </div>

      {/* Referral Link */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-sm font-bold text-gray-900 mb-2">Your Referral Link</h2>
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-3">
          <LinkIcon className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-sm text-gray-700 truncate flex-1">minetweet.app/ref/alex_mc</span>
          <Button size="sm" variant="ghost" className="text-blue-500 hover:text-blue-600">
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 p-4 border-b border-gray-200">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-gray-50 rounded-xl p-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Organizations */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Your Organizations</h2>
        {affiliateOrgs.map((org) => (
          <div key={org.name} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                {org.name[0]}
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">{org.name}</p>
                <p className="text-xs text-gray-500">{org.referrals} referrals · {org.earnings}</p>
              </div>
            </div>
            <span className={`text-xs font-medium px-3 py-1 rounded-full ${
              org.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
            }`}>
              {org.status}
            </span>
          </div>
        ))}
      </div>
    </XLayout>
  );
}

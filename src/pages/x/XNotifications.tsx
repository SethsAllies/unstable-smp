import { XLayout } from "@/components/x/XLayout";
import { Heart, Repeat2, UserPlus, MessageCircle, BadgeCheck } from "lucide-react";

const notifications = [
  { type: "like", icon: Heart, color: "text-pink-500 bg-pink-50", user: "Steve", text: "liked your post", time: "2m" },
  { type: "repost", icon: Repeat2, color: "text-green-500 bg-green-50", user: "Notch", text: "reposted your post", time: "15m" },
  { type: "follow", icon: UserPlus, color: "text-blue-500 bg-blue-50", user: "CraftNews", text: "followed you", time: "1h" },
  { type: "reply", icon: MessageCircle, color: "text-blue-500 bg-blue-50", user: "GameMaster", text: 'replied to your post: "Great build!"', time: "2h" },
  { type: "verify", icon: BadgeCheck, color: "text-blue-500 bg-blue-50", user: "MineTweet", text: "Your verification request has been received", time: "1d" },
  { type: "like", icon: Heart, color: "text-pink-500 bg-pink-50", user: "Alex and 5 others", text: "liked your post", time: "1d" },
];

export default function XNotifications() {
  return (
    <XLayout>
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900 px-4 py-3">Notifications</h1>
        <div className="flex border-b border-gray-200">
          {["All", "Verified", "Mentions"].map((tab, i) => (
            <button
              key={tab}
              className={`flex-1 py-3 text-sm font-medium hover:bg-gray-50 transition-colors ${
                i === 0 ? "font-bold text-gray-900 border-b-4 border-blue-500" : "text-gray-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {notifications.map((notif, i) => (
        <div key={i} className="flex gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notif.color}`}>
            <notif.icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-900">
              <span className="font-bold">{notif.user}</span> {notif.text}
            </p>
            <p className="text-xs text-gray-500 mt-1">{notif.time}</p>
          </div>
        </div>
      ))}
    </XLayout>
  );
}

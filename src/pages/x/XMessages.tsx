import { XLayout } from "@/components/x/XLayout";
import { Settings, Mail, Search } from "lucide-react";

const conversations = [
  { name: "Steve", username: "steve_player", lastMessage: "Sounds good, see you at spawn!", time: "2m", unread: true },
  { name: "Notch", username: "notch", lastMessage: "Thanks for the feedback!", time: "1h", unread: false },
  { name: "CraftNews", username: "craftnews", lastMessage: "We'd love to feature your build.", time: "3h", unread: true },
  { name: "GameMaster", username: "gamemaster", lastMessage: "The tournament starts at 8pm EST.", time: "1d", unread: false },
];

export default function XMessages() {
  return (
    <XLayout>
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 border-b border-gray-200">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-gray-900">Messages</h1>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <Mail className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search Direct Messages"
              className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {conversations.map((conv) => (
        <div key={conv.username} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-100">
          <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-600 flex-shrink-0">
            {conv.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900 text-sm">{conv.name}</span>
              <span className="text-gray-500 text-sm">@{conv.username}</span>
              <span className="text-gray-400 text-sm">· {conv.time}</span>
            </div>
            <p className={`text-sm truncate ${conv.unread ? "text-gray-900 font-medium" : "text-gray-500"}`}>
              {conv.lastMessage}
            </p>
          </div>
          {conv.unread && <div className="w-2.5 h-2.5 rounded-full bg-blue-500 flex-shrink-0" />}
        </div>
      ))}
    </XLayout>
  );
}

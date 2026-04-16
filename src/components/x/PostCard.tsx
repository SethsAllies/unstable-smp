import { Heart, MessageCircle, Repeat2, Share, Bookmark } from "lucide-react";
import { VerificationBadge, VerificationType } from "./VerificationBadge";

interface PostCardProps {
  displayName: string;
  username: string;
  content: string;
  time: string;
  avatar?: string;
  likes?: number;
  replies?: number;
  reposts?: number;
  verified?: VerificationType;
  image?: string;
}

export function PostCard({
  displayName, username, content, time, avatar, likes = 0, replies = 0, reposts = 0, verified, image,
}: PostCardProps) {
  return (
    <article className="flex gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
      <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0 flex items-center justify-center font-bold text-gray-600 overflow-hidden">
        {avatar ? <img src={avatar} alt={displayName} className="w-full h-full object-cover" /> : displayName[0]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 text-sm">
          <span className="font-bold text-gray-900 truncate">{displayName}</span>
          {verified && <VerificationBadge type={verified} />}
          <span className="text-gray-500 truncate">@{username}</span>
          <span className="text-gray-400">·</span>
          <span className="text-gray-500 text-sm">{time}</span>
        </div>
        <p className="text-gray-900 mt-1 whitespace-pre-wrap break-words">{content}</p>
        {image && (
          <div className="mt-3 rounded-2xl overflow-hidden border border-gray-200">
            <img src={image} alt="" className="w-full max-h-[300px] object-cover" />
          </div>
        )}
        <div className="flex justify-between mt-3 max-w-[425px] text-gray-500">
          {[
            { icon: MessageCircle, count: replies, hoverColor: "hover:text-blue-500" },
            { icon: Repeat2, count: reposts, hoverColor: "hover:text-green-500" },
            { icon: Heart, count: likes, hoverColor: "hover:text-pink-500" },
            { icon: Share, count: 0, hoverColor: "hover:text-blue-500" },
            { icon: Bookmark, count: 0, hoverColor: "hover:text-blue-500" },
          ].map(({ icon: Icon, count, hoverColor }, i) => (
            <button key={i} className={`flex items-center gap-1 text-sm ${hoverColor} transition-colors group`}>
              <div className="p-2 rounded-full group-hover:bg-gray-100 transition-colors">
                <Icon className="w-4 h-4" />
              </div>
              {count > 0 && <span>{count}</span>}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

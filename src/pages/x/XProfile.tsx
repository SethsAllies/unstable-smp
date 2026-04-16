import { XLayout } from "@/components/x/XLayout";
import { PostCard } from "@/components/x/PostCard";
import { VerificationBadge } from "@/components/x/VerificationBadge";
import { ArrowLeft, CalendarDays, MapPin, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const userPosts = [
  { displayName: "Alex", username: "alex_mc", content: "Just started a new survival world. Day 1 and already found diamonds! 💎 #Minecraft", time: "2h", likes: 15, replies: 3, reposts: 1, verified: "blue" as const },
  { displayName: "Alex", username: "alex_mc", content: "Who else thinks the nether update was the best update ever? 🔥", time: "1d", likes: 42, replies: 8, reposts: 5, verified: "blue" as const },
];

export default function XProfile() {
  return (
    <XLayout>
      {/* Header */}
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 flex items-center gap-6 px-4 py-2 border-b border-gray-200">
        <Link to="/x" className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-900" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-1">
            Alex <VerificationBadge type="blue" verifiedSince="January 2026" />
          </h1>
          <p className="text-sm text-gray-500">24 posts</p>
        </div>
      </div>

      {/* Banner */}
      <div className="h-48 bg-gradient-to-r from-blue-400 to-blue-600" />

      {/* Profile Info */}
      <div className="px-4 pb-4 border-b border-gray-200">
        <div className="flex justify-between items-end -mt-16 mb-3">
          <div className="w-32 h-32 rounded-full bg-gray-300 border-4 border-white flex items-center justify-center text-4xl font-bold text-gray-600">
            A
          </div>
          <Button variant="outline" className="rounded-full font-bold text-gray-900 border-gray-300 hover:bg-gray-50">
            Edit profile
          </Button>
        </div>
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-1">
          Alex <VerificationBadge type="blue" verifiedSince="January 2026" />
        </h2>
        <p className="text-gray-500">@alex_mc</p>
        <p className="text-gray-900 mt-3">Minecraft enthusiast, redstone engineer, and part-time adventurer. Building cool stuff one block at a time. 🧱</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Block World</span>
          <span className="flex items-center gap-1"><LinkIcon className="w-4 h-4" /> <span className="text-blue-500">minetweet.app</span></span>
          <span className="flex items-center gap-1"><CalendarDays className="w-4 h-4" /> Joined January 2026</span>
        </div>
        <div className="flex gap-4 mt-3 text-sm">
          <span><strong className="text-gray-900">128</strong> <span className="text-gray-500">Following</span></span>
          <span><strong className="text-gray-900">1,024</strong> <span className="text-gray-500">Followers</span></span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {["Posts", "Replies", "Media", "Likes"].map((tab, i) => (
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

      {/* Posts */}
      {userPosts.map((post, i) => (
        <PostCard key={i} {...post} />
      ))}
    </XLayout>
  );
}

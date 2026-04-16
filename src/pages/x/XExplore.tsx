import { XLayout } from "@/components/x/XLayout";
import { PostCard } from "@/components/x/PostCard";
import { Search } from "lucide-react";

const trendingTopics = [
  { category: "Gaming · Trending", tag: "#MinecraftSMP", posts: "12.5K" },
  { category: "Technology · Trending", tag: "#GameDev", posts: "8.2K" },
  { category: "Entertainment", tag: "#StreamerLife", posts: "5.1K" },
  { category: "Gaming", tag: "#Redstone", posts: "3.8K" },
  { category: "Sports · Trending", tag: "#Esports", posts: "2.4K" },
];

const trendingPosts = [
  { displayName: "GameMaster", username: "gamemaster", content: "The Minecraft community never ceases to amaze me. Look at these builds! 🏗️ #MinecraftSMP", time: "1h", likes: 234, replies: 45, reposts: 78, verified: "blue" as const },
  { displayName: "PixelArtist", username: "pixelartist", content: "Just finished this pixel art tribute to classic gaming. What do you think? #GameDev #PixelArt", time: "3h", likes: 167, replies: 23, reposts: 56 },
];

export default function XExplore() {
  return (
    <XLayout>
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 p-3">
        <div className="relative">
          <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search MineTweet"
            className="w-full bg-gray-100 rounded-full py-3 pl-12 pr-4 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 border border-transparent focus:border-blue-500"
          />
        </div>
      </div>

      <div className="border-b border-gray-200">
        <div className="flex">
          {["For you", "Trending", "News", "Sports", "Entertainment"].map((tab, i) => (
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

      {/* Trending Topics */}
      <div className="border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 px-4 pt-3 pb-2">Trends for you</h2>
        {trendingTopics.map((topic) => (
          <div key={topic.tag} className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors">
            <p className="text-xs text-gray-500">{topic.category}</p>
            <p className="font-bold text-gray-900">{topic.tag}</p>
            <p className="text-xs text-gray-500">{topic.posts} posts</p>
          </div>
        ))}
      </div>

      {/* Trending Posts */}
      {trendingPosts.map((post, i) => (
        <PostCard key={i} {...post} />
      ))}
    </XLayout>
  );
}

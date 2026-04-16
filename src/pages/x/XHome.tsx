import { XLayout } from "@/components/x/XLayout";
import { PostCard } from "@/components/x/PostCard";
import { Image, Smile, CalendarDays, MapPin, BarChart3 } from "lucide-react";
import { useState } from "react";

const mockPosts = [
  { displayName: "MineTweet", username: "minetweet", content: "Welcome to MineTweet! 🎉 A new social platform for gamers, students, and hobbyists. Share your thoughts and connect with others.", time: "2h", likes: 42, replies: 5, reposts: 12, verified: "gold" as const },
  { displayName: "Alex", username: "alex_mc", content: "Just built an insane redstone contraption! Who wants to see a tutorial? #Minecraft #Redstone", time: "4h", likes: 28, replies: 8, reposts: 3, verified: "blue" as const },
  { displayName: "Steve", username: "steve_player", content: "Looking for teammates for the next SMP event. Drop a reply if you're interested! 💪", time: "6h", likes: 15, replies: 12, reposts: 1 },
  { displayName: "Notch", username: "notch", content: "Throwback to the early days of block games. What a journey it's been. 🧱", time: "8h", likes: 156, replies: 34, reposts: 45, verified: "blue" as const },
  { displayName: "CraftNews", username: "craftnews", content: "BREAKING: New update drops next week with cave biomes and copper tools! #MinecraftUpdate #Gaming", time: "10h", likes: 89, replies: 22, reposts: 67, verified: "gold" as const },
];

export default function XHome() {
  const [postText, setPostText] = useState("");

  return (
    <XLayout>
      {/* Header */}
      <div className="sticky top-10 bg-white/80 backdrop-blur-md z-30 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900 px-4 py-3">Home</h1>
        <div className="flex border-b border-gray-200">
          <button className="flex-1 py-3 text-sm font-bold text-gray-900 border-b-4 border-blue-500 hover:bg-gray-50 transition-colors">For you</button>
          <button className="flex-1 py-3 text-sm text-gray-500 hover:bg-gray-50 transition-colors">Following</button>
        </div>
      </div>

      {/* Compose */}
      <div className="p-4 border-b border-gray-200 flex gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 font-bold flex-shrink-0">U</div>
        <div className="flex-1">
          <textarea
            value={postText}
            onChange={(e) => setPostText(e.target.value.slice(0, 280))}
            placeholder="What is happening?!"
            className="w-full text-xl text-gray-900 placeholder-gray-500 resize-none border-none outline-none min-h-[60px] bg-transparent"
          />
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
            <div className="flex gap-1 text-blue-500">
              {[Image, Smile, CalendarDays, MapPin, BarChart3].map((Icon, i) => (
                <button key={i} className="p-2 rounded-full hover:bg-blue-50 transition-colors">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-sm ${postText.length > 260 ? "text-red-500" : "text-gray-400"}`}>
                {postText.length}/280
              </span>
              <button
                disabled={!postText.trim()}
                className="px-5 py-2 bg-blue-500 text-white rounded-full font-bold text-sm hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      {mockPosts.map((post, i) => (
        <PostCard key={i} {...post} />
      ))}
    </XLayout>
  );
}

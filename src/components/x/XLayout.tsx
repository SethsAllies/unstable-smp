import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Search, Bell, Mail, User, Settings, BarChart3, MoreHorizontal, Feather } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const navItems = [
  { label: "Home", icon: Home, path: "/x" },
  { label: "Explore", icon: Search, path: "/x/explore" },
  { label: "Notifications", icon: Bell, path: "/x/notifications" },
  { label: "Messages", icon: Mail, path: "/x/messages" },
  { label: "Profile", icon: User, path: "/x/profile" },
  { label: "Affiliates", icon: BarChart3, path: "/x/affiliates" },
  { label: "Settings", icon: Settings, path: "/x/settings" },
];

export function XLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Test Banner */}
      <div className="bg-blue-500 text-white text-center py-2 text-sm font-medium sticky top-0 z-50">
        🚧 MineTweet is in testing mode — features are being built incrementally. Try it out and share feedback!
      </div>

      <div className="max-w-[1280px] mx-auto flex">
        {/* Left Sidebar */}
        <aside className="hidden md:flex flex-col w-[275px] min-h-screen border-r border-gray-200 px-3 py-2 sticky top-10 self-start">
          <Link to="/x" className="p-3 mb-2">
            <span className="text-2xl font-black text-blue-500">MineTweet</span>
          </Link>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path || 
                (item.path === "/x" && location.pathname === "/x");
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-4 px-4 py-3 rounded-full text-xl transition-colors hover:bg-gray-100 ${
                    active ? "font-bold text-gray-900" : "text-gray-700"
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  <span className="hidden lg:inline">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <Button className="mt-4 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 text-lg h-auto">
            <Feather className="w-5 h-5 lg:hidden" />
            <span className="hidden lg:inline">Post</span>
          </Button>

          {user && (
            <div className="mt-auto mb-4 flex items-center gap-3 p-3 rounded-full hover:bg-gray-100 cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold">
                {user.email?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="hidden lg:block text-sm">
                <p className="font-bold text-gray-900 truncate max-w-[140px]">{user.email}</p>
                <p className="text-gray-500">@user</p>
              </div>
              <MoreHorizontal className="w-5 h-5 text-gray-500 ml-auto hidden lg:block" />
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen border-r border-gray-200 max-w-[600px]">
          {children}
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block w-[350px] px-6 py-3 sticky top-10 self-start">
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search MineTweet"
              className="w-full bg-gray-100 rounded-full py-3 pl-12 pr-4 text-sm border-none outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Trending */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-4">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Trends for you</h2>
            {["#MineTweet", "#Gaming", "#Minecraft", "#SMP", "#Trending"].map((tag, i) => (
              <div key={tag} className="py-3 border-b border-gray-200 last:border-0 cursor-pointer hover:bg-gray-100 -mx-4 px-4 transition-colors">
                <p className="text-xs text-gray-500">Trending · Gaming</p>
                <p className="font-bold text-gray-900">{tag}</p>
                <p className="text-xs text-gray-500">{(i + 1) * 1234} posts</p>
              </div>
            ))}
            <p className="text-blue-500 text-sm mt-3 cursor-pointer hover:underline">Show more</p>
          </div>

          {/* Who to follow */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Who to follow</h2>
            {["Alex", "Steve", "Notch"].map((name) => (
              <div key={name} className="flex items-center gap-3 py-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-600">
                  {name[0]}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{name}</p>
                  <p className="text-gray-500 text-sm">@{name.toLowerCase()}</p>
                </div>
                <Button size="sm" className="rounded-full bg-gray-900 text-white hover:bg-gray-800 text-sm font-bold">
                  Follow
                </Button>
              </div>
            ))}
            <p className="text-blue-500 text-sm mt-3 cursor-pointer hover:underline">Show more</p>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 z-40">
        {navItems.slice(0, 5).map((item) => (
          <Link key={item.path} to={item.path} className="p-3">
            <item.icon className={`w-6 h-6 ${location.pathname === item.path ? "text-blue-500" : "text-gray-500"}`} />
          </Link>
        ))}
      </nav>
    </div>
  );
}

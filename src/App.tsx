import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Index from "./pages/Index";
import Players from "./pages/Players";
import Creators from "./pages/Creators";
import CreatorProfile from "./pages/CreatorProfile";
import SocialRedirect from "./pages/SocialRedirect";
import Events from "./pages/Events";
import Login from "./pages/Login";
import ResetPassword from "./pages/ResetPassword";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import { XHome, XExplore, XProfile, XNotifications, XMessages, XSettings, XAffiliates } from "./pages/x";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" storageKey="unstable-smp-theme">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/players" element={<Players />} />
            <Route path="/creators" element={<Creators />} />
            <Route path="/events" element={<Events />} />
            <Route path="/creator/:username" element={<CreatorProfile />} />
            <Route path="/creator/:username/:social" element={<SocialRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/x" element={<XHome />} />
            <Route path="/x/explore" element={<XExplore />} />
            <Route path="/x/profile" element={<XProfile />} />
            <Route path="/x/notifications" element={<XNotifications />} />
            <Route path="/x/messages" element={<XMessages />} />
            <Route path="/x/settings" element={<XSettings />} />
            <Route path="/x/affiliates" element={<XAffiliates />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;

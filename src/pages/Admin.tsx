import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Loader2,
  RefreshCw,
  BookOpen,
  Newspaper,
  BarChart3,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

interface ChangelogEntry {
  id: string;
  title: string;
  description: string;
  tag: string;
  published_at: string;
}

interface WikiArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
  url: string;
  thumbnail: string | null;
  last_updated: string;
}

interface Poll {
  id: string;
  question: string;
  description: string | null;
  poll_type: string;
  is_active: boolean;
  ends_at: string | null;
  created_at: string;
}

interface PollOption {
  id: string;
  poll_id: string;
  label: string;
  sort_order: number;
}

interface NewsArticle {
  id: string;
  title: string;
  content: string;
  summary: string | null;
  category: string;
  thumbnail_url: string | null;
  is_published: boolean;
  published_at: string;
}


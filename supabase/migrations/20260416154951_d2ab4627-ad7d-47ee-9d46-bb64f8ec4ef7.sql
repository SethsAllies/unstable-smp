
-- MineTweet profiles
CREATE TABLE public.x_profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  bio TEXT DEFAULT '',
  avatar_url TEXT,
  header_url TEXT,
  location TEXT,
  website TEXT,
  follower_count INTEGER NOT NULL DEFAULT 0,
  following_count INTEGER NOT NULL DEFAULT 0,
  post_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.x_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_profiles_select" ON public.x_profiles FOR SELECT USING (true);
CREATE POLICY "x_profiles_insert" ON public.x_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "x_profiles_update" ON public.x_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE TRIGGER update_x_profiles_updated_at BEFORE UPDATE ON public.x_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Posts
CREATE TABLE public.x_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  author_id UUID NOT NULL,
  content TEXT NOT NULL CHECK (char_length(content) <= 280),
  image_url TEXT,
  parent_post_id UUID REFERENCES public.x_posts(id) ON DELETE CASCADE,
  like_count INTEGER NOT NULL DEFAULT 0,
  reply_count INTEGER NOT NULL DEFAULT 0,
  repost_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_x_posts_author ON public.x_posts(author_id);
CREATE INDEX idx_x_posts_parent ON public.x_posts(parent_post_id);
ALTER TABLE public.x_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_posts_select" ON public.x_posts FOR SELECT USING (true);
CREATE POLICY "x_posts_insert" ON public.x_posts FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "x_posts_delete" ON public.x_posts FOR DELETE USING (auth.uid() = author_id OR has_role(auth.uid(), 'admin'::app_role));

-- Follows
CREATE TABLE public.x_follows (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  follower_id UUID NOT NULL,
  following_id UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(follower_id, following_id)
);
ALTER TABLE public.x_follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_follows_select" ON public.x_follows FOR SELECT USING (true);
CREATE POLICY "x_follows_insert" ON public.x_follows FOR INSERT WITH CHECK (auth.uid() = follower_id);
CREATE POLICY "x_follows_delete" ON public.x_follows FOR DELETE USING (auth.uid() = follower_id);

-- Likes
CREATE TABLE public.x_likes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  post_id UUID NOT NULL REFERENCES public.x_posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, post_id)
);
ALTER TABLE public.x_likes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_likes_select" ON public.x_likes FOR SELECT USING (true);
CREATE POLICY "x_likes_insert" ON public.x_likes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "x_likes_delete" ON public.x_likes FOR DELETE USING (auth.uid() = user_id);

-- Reposts
CREATE TABLE public.x_reposts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  post_id UUID NOT NULL REFERENCES public.x_posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, post_id)
);
ALTER TABLE public.x_reposts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_reposts_select" ON public.x_reposts FOR SELECT USING (true);
CREATE POLICY "x_reposts_insert" ON public.x_reposts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "x_reposts_delete" ON public.x_reposts FOR DELETE USING (auth.uid() = user_id);

-- Bookmarks
CREATE TABLE public.x_bookmarks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  post_id UUID NOT NULL REFERENCES public.x_posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, post_id)
);
ALTER TABLE public.x_bookmarks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_bookmarks_select" ON public.x_bookmarks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "x_bookmarks_insert" ON public.x_bookmarks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "x_bookmarks_delete" ON public.x_bookmarks FOR DELETE USING (auth.uid() = user_id);

-- Notifications
CREATE TABLE public.x_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  from_user_id UUID NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('like','follow','reply','repost','mention')),
  post_id UUID REFERENCES public.x_posts(id) ON DELETE CASCADE,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_x_notifications_user ON public.x_notifications(user_id);
ALTER TABLE public.x_notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_notifications_select" ON public.x_notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "x_notifications_insert" ON public.x_notifications FOR INSERT WITH CHECK (auth.uid() = from_user_id);
CREATE POLICY "x_notifications_update" ON public.x_notifications FOR UPDATE USING (auth.uid() = user_id);

-- Messages
CREATE TABLE public.x_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID NOT NULL,
  receiver_id UUID NOT NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_x_messages_receiver ON public.x_messages(receiver_id);
ALTER TABLE public.x_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_messages_select" ON public.x_messages FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);
CREATE POLICY "x_messages_insert" ON public.x_messages FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Verifications
CREATE TABLE public.x_verifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  type TEXT NOT NULL CHECK (type IN ('blue','gray','gold','affiliate')),
  org_name TEXT,
  org_logo_url TEXT,
  org_profile_id UUID REFERENCES public.x_profiles(id),
  verified_since TIMESTAMPTZ NOT NULL DEFAULT now(),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.x_verifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "x_verifications_select" ON public.x_verifications FOR SELECT USING (true);
CREATE POLICY "x_verifications_insert" ON public.x_verifications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "x_verifications_update_admin" ON public.x_verifications FOR UPDATE USING (has_role(auth.uid(), 'admin'::app_role));

-- Enable realtime for posts and messages
ALTER PUBLICATION supabase_realtime ADD TABLE public.x_posts;
ALTER PUBLICATION supabase_realtime ADD TABLE public.x_messages;

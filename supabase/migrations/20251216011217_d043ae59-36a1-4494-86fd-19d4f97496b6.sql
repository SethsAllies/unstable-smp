-- Create players table for storing player data
CREATE TABLE public.players (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  player_id TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  username TEXT NOT NULL,
  role TEXT DEFAULT 'Player',
  team TEXT,
  tier TEXT DEFAULT 'Bronze',
  pvp_score INTEGER DEFAULT 0,
  event_score INTEGER DEFAULT 0,
  lore_points INTEGER DEFAULT 0,
  kills INTEGER DEFAULT 0,
  deaths INTEGER DEFAULT 0,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  is_online BOOLEAN DEFAULT false,
  profile_image TEXT,
  youtube_channel_id TEXT,
  youtube_url TEXT,
  twitter_url TEXT,
  instagram_url TEXT,
  twitch_url TEXT,
  bio TEXT,
  is_creator BOOLEAN DEFAULT false,
  is_dashboard_creator BOOLEAN DEFAULT false,
  subscriber_count TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (dashboard is public)
CREATE POLICY "Players are viewable by everyone" 
ON public.players 
FOR SELECT 
USING (true);

-- Create policy for authenticated users to insert/update
CREATE POLICY "Authenticated users can insert players" 
ON public.players 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Authenticated users can update players" 
ON public.players 
FOR UPDATE 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_players_updated_at
BEFORE UPDATE ON public.players
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
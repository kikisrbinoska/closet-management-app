-- Create enum for clothing categories
CREATE TYPE public.clothing_category AS ENUM ('tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'accessories');

-- Create enum for clothing colors
CREATE TYPE public.clothing_color AS ENUM ('black', 'white', 'beige', 'pink', 'gold', 'navy', 'gray', 'brown', 'red', 'blue', 'green', 'purple', 'yellow', 'orange', 'multicolor');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL DEFAULT 'Fashion Lover',
  profile_picture_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create closet_items table
CREATE TABLE public.closet_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category clothing_category NOT NULL,
  color clothing_color NOT NULL,
  type TEXT,
  image_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create outfit_layouts table
CREATE TABLE public.outfit_layouts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  layout_data JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create saved_trends table
CREATE TABLE public.saved_trends (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  source_url TEXT,
  title TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.closet_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outfit_layouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_trends ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (allowing public access for demo purposes)
CREATE POLICY "Allow public access to profiles" ON public.profiles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access to closet_items" ON public.closet_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access to outfit_layouts" ON public.outfit_layouts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public access to saved_trends" ON public.saved_trends FOR ALL USING (true) WITH CHECK (true);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('clothing-images', 'clothing-images', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('profile-pictures', 'profile-pictures', true);

-- Create storage policies
CREATE POLICY "Allow public uploads to clothing-images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'clothing-images');
CREATE POLICY "Allow public access to clothing-images" ON storage.objects FOR SELECT USING (bucket_id = 'clothing-images');
CREATE POLICY "Allow public uploads to profile-pictures" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'profile-pictures');
CREATE POLICY "Allow public access to profile-pictures" ON storage.objects FOR SELECT USING (bucket_id = 'profile-pictures');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_closet_items_updated_at BEFORE UPDATE ON public.closet_items FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_outfit_layouts_updated_at BEFORE UPDATE ON public.outfit_layouts FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample profile data
INSERT INTO public.profiles (display_name) VALUES ('Audrey Style Enthusiast');
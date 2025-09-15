import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';

export interface ClothingItem {
  id: string;
  name: string;
  category: 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'shoes' | 'accessories';
  color: 'black' | 'white' | 'beige' | 'pink' | 'gold' | 'navy' | 'gray' | 'brown' | 'red' | 'blue' | 'green' | 'purple' | 'yellow' | 'orange' | 'multicolor';
  type?: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface OutfitLayout {
  id: string;
  name: string;
  layout_data: any;
  created_at: string;
  updated_at: string;
}

export interface SavedTrend {
  id: string;
  image_url: string;
  source_url?: string;
  title?: string;
  created_at: string;
}

export interface Profile {
  id: string;
  display_name: string;
  profile_picture_url?: string;
  created_at: string;
  updated_at: string;
}

interface OutfitStore {
  // State
  clothingItems: ClothingItem[];
  outfitLayouts: OutfitLayout[];
  savedTrends: SavedTrend[];
  profile: Profile | null;
  loading: boolean;
  error: string | null;

  // Actions
  fetchClothingItems: () => Promise<void>;
  addClothingItem: (item: Omit<ClothingItem, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  deleteClothingItem: (id: string) => Promise<void>;
  
  fetchOutfitLayouts: () => Promise<void>;
  saveOutfitLayout: (layout: Omit<OutfitLayout, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  deleteOutfitLayout: (id: string) => Promise<void>;
  
  fetchSavedTrends: () => Promise<void>;
  saveTrend: (trend: Omit<SavedTrend, 'id' | 'created_at'>) => Promise<void>;
  deleteTrend: (id: string) => Promise<void>;
  
  fetchProfile: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
  
  setError: (error: string | null) => void;
}

export const useOutfitStore = create<OutfitStore>((set, get) => ({
  // Initial state
  clothingItems: [],
  outfitLayouts: [],
  savedTrends: [],
  profile: null,
  loading: false,
  error: null,

  // Clothing items actions
  fetchClothingItems: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('closet_items')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      set({ clothingItems: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  addClothingItem: async (item) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('closet_items')
        .insert(item)
        .select()
        .single();
      
      if (error) throw error;
      
      const { clothingItems } = get();
      set({ clothingItems: [data, ...clothingItems] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  deleteClothingItem: async (id) => {
    try {
      const { error } = await supabase
        .from('closet_items')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      const { clothingItems } = get();
      set({ clothingItems: clothingItems.filter(item => item.id !== id) });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  // Outfit layouts actions
  fetchOutfitLayouts: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('outfit_layouts')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      set({ outfitLayouts: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  saveOutfitLayout: async (layout) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('outfit_layouts')
        .insert([layout])
        .select()
        .single();
      
      if (error) throw error;
      
      const { outfitLayouts } = get();
      set({ outfitLayouts: [data, ...outfitLayouts] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  deleteOutfitLayout: async (id) => {
    try {
      const { error } = await supabase
        .from('outfit_layouts')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      const { outfitLayouts } = get();
      set({ outfitLayouts: outfitLayouts.filter(layout => layout.id !== id) });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  // Saved trends actions
  fetchSavedTrends: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('saved_trends')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      set({ savedTrends: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  saveTrend: async (trend) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('saved_trends')
        .insert([trend])
        .select()
        .single();
      
      if (error) throw error;
      
      const { savedTrends } = get();
      set({ savedTrends: [data, ...savedTrends] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  deleteTrend: async (id) => {
    try {
      const { error } = await supabase
        .from('saved_trends')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      const { savedTrends } = get();
      set({ savedTrends: savedTrends.filter(trend => trend.id !== id) });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  // Profile actions
  fetchProfile: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .limit(1)
        .single();
      
      if (error && error.code !== 'PGRST116') throw error;
      set({ profile: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  updateProfile: async (updates) => {
    set({ loading: true, error: null });
    try {
      const { profile } = get();
      if (!profile) return;
      
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', profile.id)
        .select()
        .single();
      
      if (error) throw error;
      set({ profile: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },

  setError: (error) => set({ error }),
}));
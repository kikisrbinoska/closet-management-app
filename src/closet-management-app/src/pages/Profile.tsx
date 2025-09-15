import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useOutfitStore } from '@/stores/outfitStore';
import { User, Edit3, Shirt, Layout, Heart, Crown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header'; 


export default function Profile() {
  const [editData, setEditData] = useState({
    display_name: '',
    profile_picture_url: '',
  });
  const [showEditDialog, setShowEditDialog] = useState(false);
  
  const { 
    profile, 
    clothingItems, 
    outfitLayouts, 
    savedTrends,
    fetchProfile, 
    updateProfile,
    fetchClothingItems,
    fetchOutfitLayouts,
    fetchSavedTrends,
    loading 
  } = useOutfitStore();
  const { toast } = useToast();

  useEffect(() => {
    fetchProfile();
    fetchClothingItems();
    fetchOutfitLayouts();
    fetchSavedTrends();
  }, [fetchProfile, fetchClothingItems, fetchOutfitLayouts, fetchSavedTrends]);

  useEffect(() => {
    if (profile) {
      setEditData({
        display_name: profile.display_name,
        profile_picture_url: profile.profile_picture_url || '',
      });
    }
  }, [profile]);

  const handleUpdateProfile = async () => {
    if (!editData.display_name.trim()) {
      toast({
        title: "Name Required",
        description: "Please enter a display name.",
        variant: "destructive",
      });
      return;
    }

    try {
      await updateProfile(editData);
      toast({
        title: "Profile Updated!",
        description: "Your profile has been successfully updated.",
      });
      setShowEditDialog(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const stats = [
    {
      label: 'Clothing Items',
      value: clothingItems.length,
      icon: Shirt,
      color: 'text-blush-pink',
      bgColor: 'bg-blush-pink/10',
    },
    {
      label: 'Saved Outfits',
      value: outfitLayouts.length,
      icon: Layout,
      color: 'text-gold-accent',
      bgColor: 'bg-gold-accent/10',
    },
    {
      label: 'Liked Trends',
      value: savedTrends.length,
      icon: Heart,
      color: 'text-soft-beige',
      bgColor: 'bg-soft-beige/20',
    },
  ];

  if (loading && !profile) {
    return (
      <div className="min-h-screen bg-gradient-soft flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-elegant-black"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-soft">
      <Header/>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-elegant-black mb-4">
            Your Style Profile
          </h1>
          <p className="text-muted-foreground">
            Manage your fashion journey with elegance
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="overflow-hidden bg-gradient-elegant text-classic-white">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  {/* Avatar */}
                  <div className="relative">
                    <Avatar className="w-24 h-24 border-4 border-gold-accent">
                      <AvatarImage src={profile?.profile_picture_url} />
                      <AvatarFallback className="bg-gold-accent text-elegant-black text-2xl font-bold">
                        {profile?.display_name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -top-2 -right-2 bg-gold-accent rounded-full p-2">
                      <Crown className="w-4 h-4 text-elegant-black" />
                    </div>
                  </div>

                  {/* Profile Info */}
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-bold mb-2">
                      {profile?.display_name || 'Fashion Enthusiast'}
                    </h2>
                    <p className="text-classic-white/80 mb-4">
                      Member since {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'Recently'}
                    </p>
                    
                    <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
                      <DialogTrigger asChild>
                        <Button 
                          variant="secondary" 
                          className="bg-classic-white/20 text-classic-white border-classic-white/30 hover:bg-classic-white/30"
                        >
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit Profile
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Profile</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="display_name">Display Name</Label>
                            <Input
                              id="display_name"
                              value={editData.display_name}
                              onChange={(e) => setEditData({ ...editData, display_name: e.target.value })}
                              placeholder="Enter your name"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="profile_picture_url">Profile Picture URL (Optional)</Label>
                            <Input
                              id="profile_picture_url"
                              value={editData.profile_picture_url}
                              onChange={(e) => setEditData({ ...editData, profile_picture_url: e.target.value })}
                              placeholder="Enter image URL"
                            />
                          </div>
                          <div className="flex gap-2 justify-end">
                            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                              Cancel
                            </Button>
                            <Button onClick={handleUpdateProfile} disabled={loading}>
                              {loading ? 'Updating...' : 'Update Profile'}
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: 0.6 + index * 0.1,
                    type: "spring",
                    stiffness: 100 
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="text-center p-6 hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-4">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${stat.bgColor} mb-4`}>
                        <Icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                      <h3 className="font-semibold text-elegant-black mb-2">
                        {stat.label}
                      </h3>
                      <p className="text-3xl font-bold text-elegant-black">
                        {stat.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Style Journey */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="text-elegant-black flex items-center gap-2">
                  <Crown className="w-5 h-5 text-gold-accent" />
                  Your Style Journey
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gradient-soft rounded-lg">
                    <div>
                      <h4 className="font-semibold text-elegant-black">Style Enthusiast</h4>
                      <p className="text-sm text-muted-foreground">
                        Building your elegant wardrobe
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gold-accent rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-elegant-black">Active</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Items:</span>
                      <span className="font-medium text-elegant-black">{clothingItems.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Outfits Created:</span>
                      <span className="font-medium text-elegant-black">{outfitLayouts.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Trends Saved:</span>
                      <span className="font-medium text-elegant-black">{savedTrends.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Style Score:</span>
                      <span className="font-medium text-gold-accent">
                        {Math.min(100, (clothingItems.length * 10) + (outfitLayouts.length * 15) + (savedTrends.length * 5))}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
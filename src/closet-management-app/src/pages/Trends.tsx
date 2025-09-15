import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useOutfitStore } from '@/stores/outfitStore';
import { Heart, Download, Search, TrendingUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header'; 

interface Trend {
  id: string;
  image_url: string;
  title: string;
  source_url: string;
}

interface TrendCardProps {
  trend: Trend;
  onSave: () => void;
  index: number;
}

function TrendCard({ trend, onSave, index }: TrendCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1, type: "spring", stiffness: 100 }}
      className="group relative"
    >
      <Card className="overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 border-0">
        <div className="relative overflow-hidden">
          <img
            src={trend.image_url}
            alt={trend.title}
            className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white font-semibold text-sm mb-2">{trend.title}</h3>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={onSave}
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                  variant="outline"
                >
                  <Download className="w-3 h-3 mr-1" />
                  Save
                </Button>
                <Button
                  size="sm"
                  onClick={() => setIsLiked(!isLiked)}
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                  variant="outline"
                >
                  <Heart className={`w-3 h-3 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export default function Trends() {
  const [searchQuery, setSearchQuery] = useState('');
  const [trends, setTrends] = useState<Trend[]>([]);
  const { saveTrend, fetchSavedTrends, savedTrends } = useOutfitStore();
  const { toast } = useToast();

  // Safe default for savedTrends
  const safeSavedTrends = savedTrends ?? [];

  useEffect(() => {
    fetchSavedTrends?.(); // optional chaining in case undefined

    const fetchTrends = async () => {
      try {
        const response = await fetch(
          'https://api.unsplash.com/photos/random?count=12&query=fashion&client_id=lOE6ExMPnp0RQ6R_zpwS8YvEp8VquYjlUN__97kDg_4'
        );
        const data = await response.json();

        const formatted: Trend[] = (data || []).map((item: any) => ({
          id: item.id,
          image_url: item.urls?.regular || '',
          title: item.alt_description || 'Fashion Item',
          source_url: item.links?.html || '',
        }));

        setTrends(formatted);
        console.log('Fetched trends:', formatted);
      } catch (error) {
        console.error('Failed to fetch trends', error);
      }
    };

    fetchTrends();
  }, [fetchSavedTrends]);

  const handleSaveTrend = async (trend: Trend) => {
    try {
      await saveTrend?.({
        image_url: trend.image_url,
        source_url: trend.source_url,
        title: trend.title,
      });

      toast({
        title: 'Trend Saved!',
        description: `"${trend.title}" has been saved to your collection.`,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save trend. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const filteredTrends = (trends || []).filter(trend =>
    trend.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-soft">
      <Header />
      <div className="container mx-auto px-4 py-8">
        {/* Header + Search */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-elegant-black mb-4">Fashion Trends</h1>
          <p className="text-muted-foreground mb-6">Discover the latest in elegant fashion inspiration</p>

          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search trends..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="text-center p-4">
            <CardContent className="pt-4">
              <TrendingUp className="w-8 h-8 mx-auto text-blush-pink mb-2" />
              <h3 className="font-semibold text-elegant-black">Trending Now</h3>
              <p className="text-2xl font-bold text-elegant-black">{trends?.length ?? 0}</p>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="pt-4">
              <Heart className="w-8 h-8 mx-auto text-gold-accent mb-2" />
              <h3 className="font-semibold text-elegant-black">Saved Trends</h3>
              <p className="text-2xl font-bold text-elegant-black">{safeSavedTrends.length}</p>
            </CardContent>
          </Card>
          <Card className="text-center p-4">
            <CardContent className="pt-4">
              <Search className="w-8 h-8 mx-auto text-soft-beige mb-2" />
              <h3 className="font-semibold text-elegant-black">Search Results</h3>
              <p className="text-2xl font-bold text-elegant-black">{filteredTrends?.length ?? 0}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {(filteredTrends || []).map((trend, index) => (
            <div key={trend.id} className="break-inside-avoid mb-4">
              <TrendCard trend={trend} onSave={() => handleSaveTrend(trend)} index={index} />
            </div>
          ))}
        </motion.div>

        {filteredTrends?.length === 0 && searchQuery && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Search className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold text-elegant-black mb-2">No trends found</h3>
            <p className="text-muted-foreground">Try searching with different keywords</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

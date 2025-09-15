import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AddItemModal } from '@/components/AddItemModal';
import { useOutfitStore } from '@/stores/outfitStore';
import { Plus, Trash2, Shirt } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header'; // 👈 додадено


export default function Closet() {
  const [showAddModal, setShowAddModal] = useState(false);
  const { clothingItems, fetchClothingItems, deleteClothingItem, loading, error } = useOutfitStore();
  const { toast } = useToast();

  useEffect(() => {
    fetchClothingItems();
  }, [fetchClothingItems]);

  const handleDeleteItem = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await deleteClothingItem(id);
        toast({
          title: "Item Removed",
          description: "The item has been removed from your closet.",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to remove item. Please try again.",
          variant: "destructive",
        });
      }
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-soft flex items-center justify-center">
        <Card className="p-6 max-w-md w-full mx-4">
          <CardContent>
            <p className="text-center text-destructive">Error: {error}</p>
            <Button onClick={() => fetchClothingItems()} className="w-full mt-4">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-soft">
    <Header/>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1 
            className="text-4xl font-bold text-elegant-black mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Your Virtual Closet
          </motion.h1>
          <motion.p 
            className="text-muted-foreground mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Organize your wardrobe with Audrey's elegance
          </motion.p>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="bg-elegant-black hover:bg-elegant-black/90 text-classic-white"
            size="lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Item
          </Button>
        </div>

        {/* Closet View */}
        <div className="relative">
          {/* Closet Frame */}
          <div className="bg-gradient-elegant rounded-2xl p-8 shadow-2xl">
            <div className="bg-classic-white/95 rounded-xl p-6 min-h-[500px]">
              {loading ? (
                <div className="flex items-center justify-center h-96">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-elegant-black"></div>
                </div>
              ) : clothingItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-96 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Shirt className="w-16 h-16 text-muted-foreground mb-4" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-elegant-black mb-2">
                    Your closet is empty
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Start building your elegant wardrobe
                  </p>
                  <Button 
                    onClick={() => setShowAddModal(true)}
                    variant="outline"
                  >
                    Add Your First Item
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {clothingItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.3, 
                        delay: index * 0.1,
                        type: "spring",
                        stiffness: 100 
                      }}
                      whileHover={{ scale: 1.05 }}
                      className="group"
                    >
                      <Card className="overflow-hidden bg-white shadow-md hover:shadow-lg transition-all duration-300 border-0">
                        <div className="relative">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-full h-48 object-cover"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                          <Button
                            size="sm"
                            variant="destructive"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            onClick={() => handleDeleteItem(item.id, item.name)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-elegant-black mb-1 truncate">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap gap-1 text-xs">
                            <span className="bg-soft-beige text-elegant-black px-2 py-1 rounded-full capitalize">
                              {item.category}
                            </span>
                            <span className="bg-blush-pink text-elegant-black px-2 py-1 rounded-full capitalize">
                              {item.color}
                            </span>
                          </div>
                          {item.type && (
                            <p className="text-xs text-muted-foreground mt-2 truncate">
                              {item.type}
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddItemModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
      />
    </div>
  );
}
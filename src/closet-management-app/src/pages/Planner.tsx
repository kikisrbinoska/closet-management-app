import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useOutfitStore } from '@/stores/outfitStore';
import { DndContext, DragEndEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import { Save, Layout, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/Header'; 
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';


interface DroppedItem {
  id: string;
  itemId: string;
  x: number;
  y: number;
  item: any;
}

interface DraggableItemProps {
  item: any;
  isInDropZone?: boolean;
  style?: React.CSSProperties;
}

function DraggableItem({ item, isInDropZone, style }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: isInDropZone ? `dropped-${item.id}` : item.id,
  });

  const dragStyle = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    opacity: isDragging ? 0.5 : 1,
    ...style,
  };

  return (
    <div
      ref={setNodeRef}
      style={dragStyle}
      {...listeners}
      {...attributes}
      className={`cursor-grab active:cursor-grabbing ${isInDropZone ? 'absolute' : ''}`}
    >
      <Card className="w-20 h-20 overflow-hidden bg-white shadow-md border-2 border-transparent hover:border-elegant-black/20 transition-all duration-200">
        <img
          src={item.image_url}
          alt={item.name}
          className="w-full h-full object-cover"
        />
      </Card>
    </div>
  );
}

function OutfitCanvas({ droppedItems, onRemoveItem }: { droppedItems: DroppedItem[], onRemoveItem: (id: string) => void }) {
  const { isOver, setNodeRef } = useDroppable({ id: 'outfit-canvas' });

  return (
    <div
      ref={setNodeRef}
      className={`relative w-full h-96 bg-gradient-soft border-2 border-dashed rounded-lg transition-colors duration-200 ${
        isOver ? 'border-elegant-black bg-soft-beige/20' : 'border-border'
      }`}
    >
      {droppedItems.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
          <Layout className="w-12 h-12 mb-2 opacity-50" />
          <p>Drag items here to create your outfit</p>
        </div>
      )}

      {droppedItems.map(droppedItem => (
        <div key={droppedItem.id} className="group">
          <DraggableItem
            item={droppedItem.item}
            isInDropZone
            style={{
              left: droppedItem.x,
              top: droppedItem.y,
            }}
          />
          <Button
            size="sm"
            variant="destructive"
            className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-6 h-6 p-0"
            style={{
              left: droppedItem.x + 60,
              top: droppedItem.y - 10,
            }}
            onClick={() => onRemoveItem(droppedItem.id)}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      ))}
    </div>
  );
}

export default function Planner() {
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);
  const [outfitName, setOutfitName] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [dateOutfits, setDateOutfits] = useState<Record<string, any[]>>({}); // outfits per date

  const { 
    clothingItems, 
    outfitLayouts, 
    fetchClothingItems, 
    fetchOutfitLayouts,
    saveOutfitLayout,
    deleteOutfitLayout,
    loading 
  } = useOutfitStore();

  const { toast } = useToast();

  useEffect(() => {
    fetchClothingItems();
    fetchOutfitLayouts();
  }, [fetchClothingItems, fetchOutfitLayouts]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && over.id === 'outfit-canvas') {
      const item = clothingItems.find(item => item.id === active.id);
      if (item) {
        const newDroppedItem: DroppedItem = {
          id: `dropped-${Date.now()}`,
          itemId: item.id,
          x: Math.random() * 300,
          y: Math.random() * 200,
          item,
        };
        setDroppedItems(prev => [...prev, newDroppedItem]);
      }
    }
  };

  const handleRemoveItem = (id: string) => {
    setDroppedItems(prev => prev.filter(item => item.id !== id));
  };

  const handleSaveOutfit = async () => {
    if (!outfitName.trim()) {
      toast({ title: "Name Required", description: "Please enter a name for your outfit.", variant: "destructive" });
      return;
    }
    if (droppedItems.length === 0) {
      toast({ title: "Empty Outfit", description: "Please add some items to your outfit before saving.", variant: "destructive" });
      return;
    }

    try {
      await saveOutfitLayout({ name: outfitName, layout_data: droppedItems });
      toast({ title: "Outfit Saved!", description: `"${outfitName}" has been saved to your collection.` });
      setOutfitName('');
      setDroppedItems([]);
      setShowSaveDialog(false);
      fetchOutfitLayouts();
    } catch {
      toast({ title: "Error", description: "Failed to save outfit. Please try again.", variant: "destructive" });
    }
  };

  const handleLoadOutfit = (layout: any) => {
    setDroppedItems(layout.layout_data || []);
    toast({ title: "Outfit Loaded", description: `"${layout.name}" has been loaded.` });
  };

  const handleDeleteOutfit = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await deleteOutfitLayout(id);
      toast({ title: "Outfit Deleted", description: "The outfit has been removed from your collection." });
      fetchOutfitLayouts();
    } catch {
      toast({ title: "Error", description: "Failed to delete outfit. Please try again.", variant: "destructive" });
    }
  };

  const handleAssignOutfitToDate = (outfit: any) => {
    const dateKey = selectedDate.toDateString();
    setDateOutfits(prev => {
      const current = prev[dateKey] || [];
      return { ...prev, [dateKey]: [...current, outfit] };
    });
    toast({ title: "Outfit Assigned", description: `"${outfit.name}" assigned to ${dateKey}` });
  };

  const getOutfitsForDate = (date: Date) => {
    return dateOutfits[date.toDateString()] || [];
  };

  return (
    <div className="min-h-screen bg-gradient-soft">
      <Header/>
      <div className="container mx-auto px-4 py-8">
        <motion.div className="text-center mb-8" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold text-elegant-black mb-4">Outfit Planner</h1>
          <p className="text-muted-foreground mb-6">Create and save your perfect outfits</p>
        </motion.div>

        <DndContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <motion.div className="lg:col-span-1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <Card>
                <CardHeader><CardTitle className="text-elegant-black">Your Items</CardTitle></CardHeader>
                <CardContent>
                  {loading ? (
                    <div className="flex justify-center py-8">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-elegant-black"></div>
                    </div>
                  ) : clothingItems.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No items in your closet yet</p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {clothingItems.map(item => <DraggableItem key={item.id} item={item} />)}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Canvas + Saved Outfits */}
            <motion.div className="lg:col-span-3 space-y-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-elegant-black">Design Your Outfit</CardTitle>
                  <div className="flex gap-2">
                    <Button onClick={() => setDroppedItems([])} variant="outline" size="sm">Clear</Button>
                    <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
                      <DialogTrigger asChild>
                        <Button size="sm" disabled={droppedItems.length === 0}><Save className="w-4 h-4 mr-2"/>Save</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader><DialogTitle>Save Outfit</DialogTitle></DialogHeader>
                        <div className="space-y-4">
                          <Input placeholder="Enter outfit name..." value={outfitName} onChange={(e) => setOutfitName(e.target.value)} />
                          <div className="flex gap-2 justify-end">
                            <Button variant="outline" onClick={() => setShowSaveDialog(false)}>Cancel</Button>
                            <Button onClick={handleSaveOutfit}>Save Outfit</Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  <OutfitCanvas droppedItems={droppedItems} onRemoveItem={handleRemoveItem} />
                </CardContent>
              </Card>

              {/* Saved Outfits */}
              <Card>
                <CardHeader><CardTitle className="text-elegant-black">Saved Outfits</CardTitle></CardHeader>
                <CardContent>
                  {outfitLayouts.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">No saved outfits yet</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {outfitLayouts.map(layout => (
                        <Card key={layout.id} className="overflow-hidden">
                          <CardContent className="p-4">
                            <h3 className="font-semibold text-elegant-black mb-2 truncate">{layout.name}</h3>
                            <div className="flex gap-2 justify-end">
                              <Button size="sm" variant="outline" onClick={() => handleLoadOutfit(layout)}>Load</Button>
                              <Button size="sm" variant="destructive" onClick={() => handleDeleteOutfit(layout.id, layout.name)}>
                                <Trash2 className="w-4 h-4"/>
                              </Button>
                              <Button size="sm" variant="secondary" onClick={() => handleAssignOutfitToDate(layout)}>
                                Assign to Date
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </DndContext>

        {/* Calendar Section */}
        <div className="mt-8 p-4 rounded-lg bg-pink-100">
          <h2 className="text-xl font-semibold mb-4">Calendar</h2>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="w-full h-[400px] rounded-lg"
          />
          <div className="mt-4">
            <h3 className="font-semibold">Outfits for {selectedDate.toDateString()}:</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {getOutfitsForDate(selectedDate).map((outfit, idx) => (
                <Card key={idx} className="w-20 h-20 overflow-hidden">
                  <CardContent className="p-0">
                    <img src={outfit.layout_data[0]?.item?.image_url} alt={outfit.name} className="w-full h-full object-cover" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

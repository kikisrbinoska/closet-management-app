import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Sparkles, Shirt, Layout, TrendingUp, User } from 'lucide-react';
import audrey from '@/assets/audrey.jpg'; // стави ја во src/assets

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-soft">
      <Header />
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          className="flex flex-col lg:flex-row items-center lg:items-start gap-12 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Left: Text + Button */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-gold-accent rounded-full mb-6 mx-auto lg:mx-0"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Sparkles className="w-10 h-10 text-elegant-black" />
            </motion.div>

            <h1 className="text-5xl md:text-6xl font-bold text-elegant-black">
              Outfit App
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Organize your wardrobe with the timeless elegance of Audrey Hepburn.
              Create, plan, and discover fashion with sophisticated style.
            </p>

            <Button asChild size="lg" className="bg-elegant-black hover:bg-elegant-black/90">
              <Link to="/closet">
                Start Your Style Journey
              </Link>
            </Button>
          </div>

          {/* Right: Quote + Audrey Image */}
          <div className="flex-1 flex flex-col items-center text-center space-y-4">
            <p className="text-lg md:text-xl font-semibold text-elegant-black max-w-sm">
              "Elegance is the only beauty that never fades." – Audrey Hepburn
            </p>
            <img
              src={audrey}
              alt="Audrey Hepburn"
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link to="/closet" className="group">
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105">
              <Shirt className="w-8 h-8 text-blush-pink mx-auto mb-4" />
              <h3 className="font-semibold text-elegant-black mb-2">Virtual Closet</h3>
              <p className="text-sm text-muted-foreground">Organize your wardrobe elegantly</p>
            </div>
          </Link>
          <Link to="/planner" className="group">
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105">
              <Layout className="w-8 h-8 text-gold-accent mx-auto mb-4" />
              <h3 className="font-semibold text-elegant-black mb-2">Outfit Planner</h3>
              <p className="text-sm text-muted-foreground">Create perfect combinations</p>
            </div>
          </Link>
          <Link to="/trends" className="group">
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105">
              <TrendingUp className="w-8 h-8 text-soft-beige mx-auto mb-4" />
              <h3 className="font-semibold text-elegant-black mb-2">Fashion Trends</h3>
              <p className="text-sm text-muted-foreground">Discover latest inspirations</p>
            </div>
          </Link>
          <Link to="/profile" className="group">
            <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105">
              <User className="w-8 h-8 text-blush-pink mx-auto mb-4" />
              <h3 className="font-semibold text-elegant-black mb-2">Style Profile</h3>
              <p className="text-sm text-muted-foreground">Track your fashion journey</p>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;

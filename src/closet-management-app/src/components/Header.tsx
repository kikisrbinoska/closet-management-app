import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sparkles, Shirt, Layout, TrendingUp, User } from 'lucide-react';

const navigation = [
  { name: 'Closet', href: '/closet', icon: Shirt },
  { name: 'Planner', href: '/planner', icon: Layout },
  { name: 'Trends', href: '/trends', icon: TrendingUp },
  { name: 'Profile', href: '/profile', icon: User },
];

export function Header() {
  const location = useLocation();

  return (
    <header className="bg-gradient-elegant border-b border-border/20 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="flex items-center justify-center w-10 h-10 bg-gold-accent rounded-full group-hover:animate-glamour-pulse">
              <Sparkles className="w-6 h-6 text-elegant-black" />
            </div>
            <span className="text-xl font-bold text-classic-white tracking-wide">
              Outfit App
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Button
                  key={item.name}
                  variant={isActive ? "secondary" : "ghost"}
                  asChild
                  className={cn(
                    "text-classic-white hover:text-elegant-black transition-colors",
                    isActive && "bg-soft-beige text-elegant-black"
                  )}
                >
                  <Link to={item.href} className="flex items-center space-x-2">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                </Button>
              );
            })}
          </nav>

          {/* Mobile Navigation - Simplified */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" asChild>
              <Link to="/closet" className="text-classic-white">
                <Shirt className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
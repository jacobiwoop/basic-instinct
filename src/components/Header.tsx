import { Search, Home, MessageCircle, Heart, Plus, User, Menu } from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  onToggleChat: () => void;
  onNavigateCredits?: () => void;
}

export const Header = ({ onOpenMobileMenu, onToggleChat, onNavigateCredits }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between py-6 px-8 h-[92px] border-b border-gray-100 bg-white sticky top-0 z-10">
      <div className="flex items-center gap-2 md:gap-4 flex-1 max-w-sm min-w-0">
        {/* Mobile Menu Button */}
        <button 
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
        >
          <Menu size={24} className="text-gray-700" />
        </button>

        {/* Search */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all text-sm"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 md:gap-6 flex-shrink-0">
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
          <Home size={24} className="text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
          <User size={24} className="text-gray-700" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Heart size={24} className="text-gray-700" />
        </button>
        <button 
          onClick={onToggleChat}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
        >
          <MessageCircle size={24} className="text-gray-700" />
          <span className="absolute top-2 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

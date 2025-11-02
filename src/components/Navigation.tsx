import { Bus, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { Page } from './LandingPage';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  onLoginClick: () => void;
}

export function Navigation({ currentPage, onNavigate, onLoginClick }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: Page }[] = [
    { label: 'Trang Chủ', page: 'home' },
    { label: 'Đặt Chỗ', page: 'booking' },
    { label: 'Trạng Thái', page: 'trip-status' },
    { label: 'Về Chúng Tôi', page: 'about' },
    { label: 'Liên Hệ', page: 'contact' },
  ];

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavigate('home')}
          >
            <div className="bg-amber-500 p-2 rounded-lg">
              <Bus className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-800">Kidy Smart Care</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigate(item.page)}
                className={`transition-colors ${
                  currentPage === item.page
                    ? 'text-amber-600 font-medium'
                    : 'text-gray-600 hover:text-amber-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Login Button - Desktop */}
          <div className="hidden md:block">
            <Button onClick={onLoginClick} className="bg-amber-500 hover:bg-amber-600">
              Đăng Nhập / Đăng Ký
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigate(item.page)}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === item.page
                    ? 'bg-amber-100 text-amber-600 font-medium'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <Button onClick={onLoginClick} className="w-full bg-amber-500 hover:bg-amber-600">
              Đăng Nhập / Đăng Ký
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}

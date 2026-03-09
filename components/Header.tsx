'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Droplet, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { authAPI } from '@/lib/api';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const profile = await authAPI.getProfile();
        setIsLoggedIn(true);
        setUserRole(profile.user.role);
      } catch (error) {
        setIsLoggedIn(false);
        setUserRole(null);
      }
    };

    checkAuth();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      setIsLoggedIn(false);
      setUserRole(null);
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Droplet className="w-6 h-6 text-primary" />
          <span>BloodDonation</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/find-donors" className="text-sm hover:text-primary transition-colors">
            Find Donors
          </Link>
          <Link href="/about" className="text-sm hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-sm hover:text-primary transition-colors">
            Contact
          </Link>
          {isLoggedIn && userRole === 'admin' && (
            <Link href="/admin" className="text-sm hover:text-primary transition-colors">
              Admin
            </Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard" className="text-sm px-4 py-2 border border-primary rounded hover:bg-primary/10 transition-colors">
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm px-4 py-2 border border-primary rounded hover:bg-primary/10 transition-colors">
                Login
              </Link>
              <Link href="/register" className="text-sm px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-secondary/50">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link href="/" className="block text-sm hover:text-primary transition-colors py-2">
              Home
            </Link>
            <Link href="/find-donors" className="block text-sm hover:text-primary transition-colors py-2">
              Find Donors
            </Link>
            <Link href="/about" className="block text-sm hover:text-primary transition-colors py-2">
              About
            </Link>
            <Link href="/contact" className="block text-sm hover:text-primary transition-colors py-2">
              Contact
            </Link>
            {isLoggedIn && userRole === 'admin' && (
              <Link href="/admin" className="block text-sm hover:text-primary transition-colors py-2">
                Admin
              </Link>
            )}
            
            <div className="pt-4 space-y-2 border-t border-border">
              {isLoggedIn ? (
                <>
                  <Link href="/dashboard" className="block px-4 py-2 border border-primary rounded hover:bg-primary/10 transition-colors text-center">
                    Dashboard
                  </Link>
                  <button
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block px-4 py-2 border border-primary rounded hover:bg-primary/10 transition-colors text-center">
                    Login
                  </Link>
                  <Link href="/register" className="block px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors text-center">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

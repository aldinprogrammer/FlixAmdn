"use client";
import Link from 'next/link';
import { UserAuth } from '../context/AuthContext';
import { useEffect, useState } from 'react';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import AdBanner728 from './ads/AdBanner728';

export default function Navbar() {
  const { user } = UserAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${pathname === '/login' || pathname === '/register' ? 'absolute bg-transparent' : ''}`}>
      <Link href="/">
        <h1 className="logo">FLIX AMDN</h1>
      </Link>
      <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}>
        <AdBanner728 />
      </div>
      <div className="nav-actions">
        <Link href="/search">
          <button className="btn-nav" style={{display: 'flex', alignItems: 'center', padding: '8px', borderRadius: '50%'}}>
            <Search className="search-icon" size={22} />
          </button>
        </Link>
        {user ? (
          <>
            <Link href="/my-list">
              <button className="btn-nav">My List</button>
            </Link>
            <button onClick={handleLogout} className="btn-primary">Logout</button>
          </>
        ) : (
          <>
            <Link href="/login">
              <button className="btn-nav">Sign In</button>
            </Link>
            <Link href="/register">
              <button className="btn-primary">Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

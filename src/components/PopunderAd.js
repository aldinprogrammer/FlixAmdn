"use client";
import { useEffect } from 'react';

export default function PopunderAd() {
  useEffect(() => {
    const SMARTLINK_URL = "https://www.effectivecpmnetwork.com/rmc78jkch?key=b0d2974fb7f38eac233548ef3dd45a7f";
    
    const handleFirstClick = () => {
      // Check if ad was already shown in this session
      if (!sessionStorage.getItem('adShown')) {
        // Open the ad in a new tab (pop-under behavior depends on browser settings, usually it opens a new tab)
        window.open(SMARTLINK_URL, '_blank');
        // Set the flag so it doesn't trigger again this session
        sessionStorage.setItem('adShown', 'true');
      }
      // Remove the event listener immediately after the first click
      document.removeEventListener('click', handleFirstClick);
    };

    // Only add the listener if the ad hasn't been shown yet in this session
    if (!sessionStorage.getItem('adShown')) {
      document.addEventListener('click', handleFirstClick);
    }

    // Cleanup on unmount
    return () => {
      document.removeEventListener('click', handleFirstClick);
    };
  }, []);

  // This component doesn't render anything visually
  return null;
}

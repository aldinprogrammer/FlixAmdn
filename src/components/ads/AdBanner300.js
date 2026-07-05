"use client";
import { useEffect, useRef } from 'react';

export default function AdBanner300() {
  const bannerRef = useRef(null);

  useEffect(() => {
    if (bannerRef.current && !bannerRef.current.querySelector('script')) {
      window.atOptions = {
        'key' : 'b30915eb3c26238c0e118a6f89afdc63',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = 'https://www.highperformanceformat.com/b30915eb3c26238c0e118a6f89afdc63/invoke.js';
      bannerRef.current.appendChild(script);
    }
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
      <div ref={bannerRef}></div>
    </div>
  );
}

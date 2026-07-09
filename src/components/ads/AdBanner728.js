"use client";
import { useEffect, useRef } from 'react';

export default function AdBanner728() {
  const bannerRef = useRef(null);

  useEffect(() => {
    if (bannerRef.current && !bannerRef.current.querySelector('script')) {
      window.atOptions = {
        'key' : 'c558e3a7111133fee96bbcdd726485b6',
        'format' : 'iframe',
        'height' : 90,
        'width' : 728,
        'params' : {}
      };
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = 'https://www.highperformanceformat.com/c558e3a7111133fee96bbcdd726485b6/invoke.js';
      bannerRef.current.appendChild(script);
    }
  }, []);

  return (
    <div className="desktop-ad">
      <div ref={bannerRef}></div>
    </div>
  );
}

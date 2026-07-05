"use client";
import { useEffect, useRef } from 'react';

export default function AdNative() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && !containerRef.current.querySelector('script')) {
      const script = document.createElement('script');
      script.async = true;
      script.dataset.cfasync = 'false';
      script.src = 'https://pl30222755.effectivecpmnetwork.com/dbba68a00f6e1e36d381bcc94f70e726/invoke.js';
      containerRef.current.appendChild(script);
    }
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0', width: '100%', overflow: 'hidden' }}>
      <div ref={containerRef} id="container-dbba68a00f6e1e36d381bcc94f70e726"></div>
    </div>
  );
}

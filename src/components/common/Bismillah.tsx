// src/components/common/Bismillah.tsx
'use client';

import { useState, useEffect } from 'react';

export default function Bismillah() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-[72px] bg-black"></div>; // Placeholder
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bismillah-container">
      <div className="bismillah-text">
        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
      </div>
    </div>
  );
}
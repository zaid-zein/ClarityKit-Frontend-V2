import Link from 'next/link';
import React from 'react';

export const Logo = () => {
  return (
    <Link href="/preprocessing" className="text-xl font-bold tracking-wide md:text-2xl">
      Clarity Kit
    </Link>
  );
};

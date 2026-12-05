'use client';

import { ThemeProvider } from 'next-themes';
import React from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      // Follow the visitor's system setting until they pick a theme.
      defaultTheme="system"
      enableSystem
      // Swap every colour at once instead of letting each element run its own
      // colour transition at a different speed.
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}

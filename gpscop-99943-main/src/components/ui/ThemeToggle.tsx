import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { Button } from '@/components/ui/button';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      className="border-gpscop-accent/50 hover:bg-gpscop-accent/20 h-9 w-9 p-0"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4 text-gpscop-accent" />
      ) : (
        <Moon className="h-4 w-4 text-gpscop-accent" />
      )}
    </Button>
  );
};

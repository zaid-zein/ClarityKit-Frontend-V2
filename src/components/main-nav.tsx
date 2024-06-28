import React from 'react';

import { Icons } from '@/components/icons';
import { Link } from '@/components/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/providers/auth-provider';

export const MainNav = () => {
  const { token: isLoggedIn } = useAuth();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger className="block md:hidden">
          <Icons.menu />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {isLoggedIn && (
            <DropdownMenuItem>
              <Link className="text-md flex items-center gap-1 font-medium" href="/preprocessing/">
                <Icons.info className="mr-2 h-4 w-4" /> Preprocessing
              </Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem>
            <Link className="text-md flex items-center gap-1 font-medium" href="/about/">
              <Icons.info className="mr-2 h-4 w-4" /> About
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Link className="text-md flex items-center gap-1 font-medium" href="/instructions/">
              <Icons.book className="mr-2 h-4 w-4" /> Instructions
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <nav className="hidden gap-4 md:flex">
        {isLoggedIn && (
          <Link
            className="text-md font-medium text-foreground transition-colors hover:text-foreground"
            href="/preprocessing/"
          >
            Preprocessing
          </Link>
        )}
        <Link className="text-md font-medium text-foreground/80 transition-colors hover:text-foreground" href="/about/">
          About
        </Link>
        <Link
          className="text-md font-medium text-foreground/80 transition-colors hover:text-foreground"
          href="/instructions/"
        >
          Instructions
        </Link>
      </nav>
    </>
  );
};

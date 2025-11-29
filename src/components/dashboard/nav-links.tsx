'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Book,
  Home,
  Users,
  FileText,
  Gavel,
  BadgeHelp,
  GraduationCap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NavLink } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function NavLinks({ isCollapsed }: { isCollapsed: boolean }) {
  const pathname = usePathname();
  const isTeacher = pathname.startsWith('/dashboard/teacher');

  const teacherLinks: NavLink[] = [
    { href: '/dashboard/teacher', label: 'Dashboard', icon: Home },
    { href: '/dashboard/teacher/classes', label: 'Classes', icon: Users },
    { href: '/dashboard/teacher/summarizer', label: 'AI Summarizer', icon: Book },
    { href: '/dashboard/teacher/assignments', label: 'Assignments', icon: FileText },
    { href: '/dashboard/teacher/appeals', label: 'Appeals', icon: Gavel, badge: 1 },
  ];

  const studentLinks: NavLink[] = [
    { href: '/dashboard/student', label: 'Dashboard', icon: Home },
    { href: '/dashboard/student/classes', label: 'My Classes', icon: Users },
    { href: '/dashboard/student/assignments', label: 'Assignments', icon: FileText },
    { href: '/dashboard/student/grades', label: 'My Grades', icon: GraduationCap },
  ];

  const links = isTeacher ? teacherLinks : studentLinks;

  return (
    <TooltipProvider>
      <nav className="grid gap-2 text-lg font-medium">
        {links.map(({ href, label, icon: Icon, badge }) => {
          const isActive = pathname === href;
          return isCollapsed ? (
            <Tooltip key={href} delayDuration={0}>
              <TooltipTrigger asChild>
                <Link
                  href={href}
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-10 md:w-10',
                    isActive && 'bg-accent text-accent-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{label}</TooltipContent>
            </Tooltip>
          ) : (
            <Link
              key={href}
              href={href}
              className={cn(
                'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground',
                isActive && 'bg-accent text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
              {badge && (
                <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                  {badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>
    </TooltipProvider>
  );
}

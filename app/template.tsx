import { ViewTransition } from '@/components/site/view-transition';

interface TemplateProps {
  children: React.ReactNode;
}

/**
 * Each page is its own view transition boundary. React only animates the
 * parts of a page change that sit inside one; without this the old page
 * vanished in a single frame, surface and all, while only the shared name
 * and contact row moved.
 */
export default function Template({ children }: TemplateProps) {
  return (
    <ViewTransition enter="page-arrive" exit="page-leave" default="none">
      {children}
    </ViewTransition>
  );
}

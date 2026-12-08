import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';

// Goes to a page through the page transition when there is one
export const navigateTo = (link: string, router: AppRouterInstance) => {
  const animate = window.pageTransition;
  if (animate) animate(link);
  else router.push(link);
};

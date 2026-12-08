export {}; // module

declare global {
  interface Window {
    pageTransition?: (link: string) => void;
    lenis?: import('lenis').default;
  }
}

// Minimal types for the vendored page-flip build
export declare class PageFlip {
  constructor(el: HTMLElement, settings: Record<string, unknown>);
  loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
  on(event: string, cb: (e: { data: unknown }) => void): this;
  flipNext(corner?: string): void;
  flipPrev(corner?: string): void;
  flip(page: number, corner?: string): void;
  turnToPage(page: number): void;
  getCurrentPageIndex(): number;
  getPageCount(): number;
  getOrientation(): string;
  update(): void;
}

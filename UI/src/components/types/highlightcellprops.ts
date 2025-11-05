
export interface HighlightProps {
  children: string | number;
  query?: string | number | Array<string | number>;
  unstyled?: boolean;
  highlightClass?: string;
}
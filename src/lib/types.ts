export interface Coaster {
  name: string;
  slug: string;
  status: "operating" | "defunct";
  yearOpened: number;
  yearClosed: number | null;
  type: string;
  height: number; // feet
  speed: number; // mph
  length: number; // feet
  inversions: number;
  manufacturer: string;
  description: string;
}

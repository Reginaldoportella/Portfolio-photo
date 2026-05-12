export type PhotoCategory =
  | "Skate"
  | "Paisagens"
  | "Street Photography"
  | "Lifestyle"
  | "Retratos"
  | "Eventos"
  | "Mobile Photography";

export type Photo = {
  id: string;
  title: string;
  category: PhotoCategory;
  image: string;
  alt: string;
  location?: string;
  description?: string;
};

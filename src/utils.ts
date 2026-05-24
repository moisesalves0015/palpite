import { Top10Category } from "./types";
import { INITIAL_CATEGORIES } from "./data";

/**
 * Normalizes text in Brazilian Portuguese:
 * 1. Trim whitespaces
 * 2. Lowercase
 * 3. Removes accents/diacritics (e.g. 'ã' -> 'a')
 * 4. Removes non-alphanumeric punctuation keeping basic spaces
 */
export function normalizeText(text: string): string {
  if (!text) return "";
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/[^a-z0-9\s]/g, "") // Remove punctuation
    .replace(/\s+/g, " "); // Collapse multiple spaces to single
}

/**
 * Checks if a player's guess matches any of the accepted strings for an item
 */
export function checkMatch(guess: string, itemName: string, acceptedMatches: string[]): boolean {
  const normGuess = normalizeText(guess);
  if (!normGuess) return false;

  // Check direct name match
  if (normalizeText(itemName) === normGuess) {
    return true;
  }

  // Check aliases/acceptedMatches
  return acceptedMatches.some((match) => normalizeText(match) === normGuess);
}

/**
 * Load categories from LocalStorage or seed defaults if empty
 */
export function loadCategories(): Top10Category[] {
  try {
    const saved = localStorage.getItem("top10_categories");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Erro ao carregar categorias do localStorage", error);
  }
  // Fallback to seed data and persist it immediately
  saveCategories(INITIAL_CATEGORIES);
  return INITIAL_CATEGORIES;
}

/**
 * Save categories to LocalStorage
 */
export function saveCategories(categories: Top10Category[]): void {
  try {
    localStorage.setItem("top10_categories", JSON.stringify(categories));
  } catch (error) {
    console.error("Erro ao salvar categorias no localStorage", error);
  }
}

/**
 * Color options for game players
 */
export interface ColorOption {
  hex: string;
  name: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
}

export const PLAYER_COLORS: ColorOption[] = [
  { hex: "#ef4444", name: "Vermelho", bgClass: "bg-red-500", borderClass: "border-red-500", textClass: "text-red-500" },
  { hex: "#3b82f6", name: "Azul", bgClass: "bg-blue-500", borderClass: "border-blue-500", textClass: "text-blue-500" },
  { hex: "#10b981", name: "Verde", bgClass: "bg-emerald-500", borderClass: "border-emerald-500", textClass: "text-emerald-500" },
  { hex: "#eab308", name: "Amarelo", bgClass: "bg-yellow-500", borderClass: "border-yellow-500", textClass: "text-yellow-500" },
  { hex: "#a855f7", name: "Roxo", bgClass: "bg-purple-500", borderClass: "border-purple-500", textClass: "text-purple-500" },
  { hex: "#f97316", name: "Laranja", bgClass: "bg-orange-500", borderClass: "border-orange-500", textClass: "text-orange-500" },
  { hex: "#06b6d4", name: "Ciano", bgClass: "bg-cyan-500", borderClass: "border-cyan-500", textClass: "text-cyan-500" },
  { hex: "#ec4899", name: "Rosa", bgClass: "bg-pink-500", borderClass: "border-pink-500", textClass: "text-pink-500" },
];

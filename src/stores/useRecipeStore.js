import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useRecipeStore = create(
    persist(
        (set, get) => ({
            recipes: [],
            categories: ['Entrée', 'Plat', 'Dessert', 'Cocktail', 'Préparation'],

            addRecipe: (recipe) => set((state) => ({
                recipes: [...state.recipes, { ...recipe, id: crypto.randomUUID(), lastUpdate: new Date().toISOString() }]
            })),

            updateRecipe: (id, updates) => set((state) => ({
                recipes: state.recipes.map((r) => (r.id === id ? { ...r, ...updates, lastUpdate: new Date().toISOString() } : r))
            })),

            deleteRecipe: (id) => set((state) => ({
                recipes: state.recipes.filter((r) => r.id !== id)
            })),
        }),
        {
            name: 'recipe-storage',
        }
    )
);

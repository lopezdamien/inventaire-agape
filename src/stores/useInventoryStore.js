import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useInventoryStore = create(
    persist(
        (set, get) => ({
            ingredients: [],
            // Initial Categories based on Ratatool
            categories: [
                { id: 'cat_1', name: 'Fruits & Légumes', icon: 'carrot', exportActive: true },
                { id: 'cat_2', name: 'Épicerie', icon: 'package', exportActive: true },
                { id: 'cat_3', name: 'Crèmerie', icon: 'milk', exportActive: true },
                { id: 'cat_4', name: 'Viandes', icon: 'beef', exportActive: true },
                { id: 'cat_5', name: 'Poissons', icon: 'fish', exportActive: true },
                { id: 'cat_6', name: 'Alcools', icon: 'wine', exportActive: true },
                { id: 'cat_7', name: 'Non Alimentaire', icon: 'box', exportActive: true },
                { id: 'cat_8', name: 'B.O.F', icon: 'cheese', exportActive: true },
                { id: 'cat_9', name: 'Boissons Chaudes', icon: 'coffee', exportActive: true },
                { id: 'cat_10', name: 'Softs', icon: 'cup-soda', exportActive: true },
                { id: 'cat_11', name: 'Surgelé', icon: 'snowflake', exportActive: true },
            ],
            suppliers: [],

            // --- Ingredients Actions ---
            addIngredient: (ingredient) => set((state) => ({
                ingredients: [...state.ingredients, {
                    ...ingredient,
                    id: crypto.randomUUID(),
                    stock: 0,
                    lastUpdate: new Date().toISOString(),
                    // Ensure defaults for new fields
                    allergens: ingredient.allergens || [],
                    tva: ingredient.tva || 5.5,
                    unitType: ingredient.unitType || 'kg',
                    quantityPerPackage: ingredient.quantityPerPackage || 1,
                    traceability: ingredient.traceability || false
                }]
            })),

            updateIngredient: (id, updates) => set((state) => ({
                ingredients: state.ingredients.map((ing) => (ing.id === id ? { ...ing, ...updates, lastUpdate: new Date().toISOString() } : ing))
            })),

            deleteIngredient: (id) => set((state) => ({
                ingredients: state.ingredients.filter((ing) => ing.id !== id)
            })),

            updateStock: (id, quantity) => set((state) => ({
                ingredients: state.ingredients.map((ing) => (ing.id === id ? { ...ing, stock: quantity } : ing))
            })),

            // --- Categories Actions ---
            addCategory: (category) => set((state) => ({
                categories: [...state.categories, { ...category, id: crypto.randomUUID() }]
            })),

            updateCategory: (id, updates) => set((state) => ({
                categories: state.categories.map((cat) => (cat.id === id ? { ...cat, ...updates } : cat))
            })),

            deleteCategory: (id) => set((state) => ({
                categories: state.categories.filter((cat) => cat.id !== id)
            })),

            // --- Suppliers Actions ---
            addSupplier: (supplier) => set((state) => ({
                suppliers: [...state.suppliers, { ...supplier, id: crypto.randomUUID() }]
            })),

            updateSupplier: (id, updates) => set((state) => ({
                suppliers: state.suppliers.map((sup) => (sup.id === id ? { ...sup, ...updates } : sup))
            })),

            deleteSupplier: (id) => set((state) => ({
                suppliers: state.suppliers.filter((sup) => sup.id !== id)
            })),
        }),
        {
            name: 'inventory-storage',
            version: 2, // Increment version for migration if needed (though simple overwrite here)
            migrate: (persistedState, version) => {
                if (version === 0) {
                    // simple migration logic if needed, but for now just returning state
                    return persistedState;
                }
                return persistedState;
            },
        }
    )
);

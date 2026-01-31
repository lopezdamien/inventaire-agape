import React, { useState } from 'react';
import { useRecipeStore } from '../stores/useRecipeStore';
import { useInventoryStore } from '../stores/useInventoryStore';
import { Plus, Search, Edit2, Trash2, ChefHat } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import RecipeModal from '../components/recipes/RecipeModal';

export default function Recipes() {
    const { recipes, deleteRecipe } = useRecipeStore();
    const { ingredients } = useInventoryStore(); // Needed for cost calculation
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRecipe, setEditingRecipe] = useState(null);

    // Helper to calculate recipe cost
    const calculateCost = (recipeIngredients) => {
        return recipeIngredients.reduce((total, item) => {
            const ing = ingredients.find(i => i.id === item.ingredientId);
            if (!ing) return total;
            // Simple unit conversion assumption: stored price is per 'unit' (kg/L/pc)
            // We assume item.quantity is in the SAME unit for simplicity MVP.
            // Real app needs unit conversion (g to kg, ml to L).
            return total + (ing.price * item.quantity);
        }, 0);
    };

    const filteredRecipes = recipes.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Fiches Techniques</h1>
                    <p className="text-gray-500">Créez vos recettes et analysez vos coûts</p>
                </div>
                <Button onClick={() => { setEditingRecipe(null); setIsModalOpen(true); }}>
                    <Plus size={20} className="mr-2" />
                    Nouvelle Recette
                </Button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-gray-100 relative">
                    <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Rechercher une recette..."
                        className="w-full max-w-md pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-primary"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                            <tr>
                                <th className="px-6 py-4">Nom</th>
                                <th className="px-6 py-4">Catégorie</th>
                                <th className="px-6 py-4">Portions</th>
                                <th className="px-6 py-4">Coût Matière</th>
                                <th className="px-6 py-4">Prix Vente</th>
                                <th className="px-6 py-4">Marge</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredRecipes.length === 0 ? (
                                <tr>
                                    <td colSpan="7" className="p-12 text-center text-gray-500 flex flex-col items-center justify-center">
                                        <ChefHat size={48} className="mb-4 text-gray-300" />
                                        <p>Aucune recette créée.</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredRecipes.map((recipe) => {
                                    const cost = calculateCost(recipe.ingredients);
                                    const portionCost = cost / (recipe.portions || 1);
                                    const margin = recipe.sellingPrice ? ((recipe.sellingPrice - portionCost) / recipe.sellingPrice * 100) : 0;

                                    return (
                                        <tr key={recipe.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-gray-900">{recipe.name}</td>
                                            <td className="px-6 py-4"><Badge>{recipe.category}</Badge></td>
                                            <td className="px-6 py-4 text-gray-600">{recipe.portions}</td>
                                            <td className="px-6 py-4 text-gray-800 font-mono">
                                                {portionCost.toFixed(2)} €
                                                <span className="text-xs text-gray-400 block">Total: {cost.toFixed(2)}€</span>
                                            </td>
                                            <td className="px-6 py-4 font-mono">{recipe.sellingPrice ? recipe.sellingPrice + ' €' : '-'}</td>
                                            <td className="px-6 py-4">
                                                {recipe.sellingPrice && (
                                                    <span className={`font-bold ${margin < 70 ? 'text-red-500' : 'text-green-600'}`}>
                                                        {margin.toFixed(1)}%
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right flex justify-end gap-2">
                                                <button onClick={() => { setEditingRecipe(recipe); setIsModalOpen(true); }} className="p-1 text-gray-400 hover:text-primary"><Edit2 size={18} /></button>
                                                <button onClick={() => deleteRecipe(recipe.id)} className="p-1 text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal integrated */}
            <RecipeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} recipeToEdit={editingRecipe} />
        </div>
    );
}

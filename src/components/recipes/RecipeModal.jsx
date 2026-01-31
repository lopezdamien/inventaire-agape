import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Trash2, Calculator } from 'lucide-react';
import { useRecipeStore } from '../../stores/useRecipeStore';
import { useInventoryStore } from '../../stores/useInventoryStore';
import { Button } from '../ui/Button';

export default function RecipeModal({ isOpen, onClose, recipeToEdit = null }) {
    const { addRecipe, updateRecipe, categories } = useRecipeStore();
    const { ingredients: allIngredients } = useInventoryStore();

    const [formData, setFormData] = useState({
        name: '',
        category: '',
        portions: 1,
        sellingPrice: 0,
        ingredients: [], // { ingredientId, quantity }
        instructions: ''
    });

    const [searchIng, setSearchIng] = useState('');

    useEffect(() => {
        if (recipeToEdit) {
            setFormData(recipeToEdit);
        } else {
            setFormData({
                name: '',
                category: categories[0] || '',
                portions: 1,
                sellingPrice: 0,
                ingredients: [],
                instructions: ''
            });
        }
    }, [recipeToEdit, categories, isOpen]);

    // Calculations
    const calculateTotalCost = () => {
        return formData.ingredients.reduce((total, item) => {
            const ing = allIngredients.find(i => i.id === item.ingredientId);
            return total + ((ing?.price || 0) * item.quantity);
        }, 0);
    };

    const totalCost = calculateTotalCost();
    const portionCost = totalCost / (formData.portions || 1);
    const margin = formData.sellingPrice > 0
        ? ((formData.sellingPrice - portionCost) / formData.sellingPrice * 100)
        : 0;

    const handleAddIngredient = (ingId) => {
        setFormData(prev => ({
            ...prev,
            ingredients: [...prev.ingredients, { ingredientId: ingId, quantity: 0 }]
        }));
        setSearchIng('');
    };

    const handleUpdateIngredientQty = (index, qty) => {
        const newIngs = [...formData.ingredients];
        newIngs[index].quantity = parseFloat(qty) || 0;
        setFormData(prev => ({ ...prev, ingredients: newIngs }));
    };

    const handleRemoveIngredient = (index) => {
        const newIngs = formData.ingredients.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, ingredients: newIngs }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (recipeToEdit) {
            updateRecipe(recipeToEdit.id, formData);
        } else {
            addRecipe(formData);
        }
        onClose();
    };

    if (!isOpen) return null;

    // Filter ingredients for search
    const availableIngredients = allIngredients.filter(ing =>
        !formData.ingredients.some(i => i.ingredientId === ing.id) &&
        ing.name.toLowerCase().includes(searchIng.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col">
                <div className="flex justify-between items-center p-6 border-b border-gray-100 flex-shrink-0">
                    <h2 className="text-xl font-bold text-gray-900">
                        {recipeToEdit ? 'Modifier Fiche Technique' : 'Nouvelle Fiche Technique'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {/* Header Info */}
                    <div className="grid grid-cols-12 gap-6">
                        <div className="col-span-6">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la recette</label>
                            <input
                                type="text"
                                required
                                className="w-full rounded-lg border-gray-300 border px-3 py-2"
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Ex: Fond de veau"
                            />
                        </div>
                        <div className="col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                            <select
                                className="w-full rounded-lg border-gray-300 border px-3 py-2"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nb Portions</label>
                            <input
                                type="number"
                                min="1"
                                className="w-full rounded-lg border-gray-300 border px-3 py-2"
                                value={formData.portions}
                                onChange={e => setFormData({ ...formData, portions: parseInt(e.target.value) || 1 })}
                            />
                        </div>
                    </div>

                    {/* Ingredients Section */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Ingrédients</h3>

                        {/* Ingredient List */}
                        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                            {formData.ingredients.length === 0 && (
                                <p className="text-center text-gray-400 text-sm py-2">Ajoutez des ingrédients pour calculer le coût.</p>
                            )}
                            {formData.ingredients.map((item, idx) => {
                                const ing = allIngredients.find(i => i.id === item.ingredientId);
                                return (
                                    <div key={item.ingredientId} className="flex items-center gap-4 bg-white p-2 rounded shadow-sm">
                                        <div className="flex-1 font-medium">{ing?.name}</div>
                                        <div className="w-32 flex items-center gap-2">
                                            <input
                                                type="number"
                                                step="0.001"
                                                className="w-20 border rounded px-2 py-1 text-right"
                                                value={item.quantity}
                                                onChange={(e) => handleUpdateIngredientQty(idx, e.target.value)}
                                            />
                                            <span className="text-sm text-gray-500">{ing?.unit}</span>
                                        </div>
                                        <div className="w-24 text-right font-mono text-sm text-gray-700">
                                            {((ing?.price || 0) * item.quantity).toFixed(2)} €
                                        </div>
                                        <button onClick={() => handleRemoveIngredient(idx)} className="text-gray-400 hover:text-red-500">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                );
                            })}

                            {/* Add Ingredient Search */}
                            <div className="relative mt-4">
                                <div className="flex items-center gap-2 text-gray-500 mb-2">
                                    <Plus size={16} />
                                    <span className="text-sm font-medium">Ajouter un ingrédient</span>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Rechercher..."
                                    className="w-full rounded border-gray-300 border px-3 py-2 text-sm"
                                    value={searchIng}
                                    onChange={(e) => setSearchIng(e.target.value)}
                                />
                                {searchIng && (
                                    <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 mt-1 max-h-48 overflow-y-auto rounded shadow-lg z-10">
                                        {availableIngredients.length === 0 ? (
                                            <div className="p-3 text-sm text-gray-500">Aucun résultat</div>
                                        ) : (
                                            availableIngredients.map(ing => (
                                                <div
                                                    key={ing.id}
                                                    className="p-2 hover:bg-gray-50 cursor-pointer flex justify-between"
                                                    onClick={() => handleAddIngredient(ing.id)}
                                                >
                                                    <span className="font-medium">{ing.name}</span>
                                                    <span className="text-xs text-gray-400">{ing.price}€/{ing.unit}</span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Economics */}
                    <div className="grid grid-cols-3 gap-6">
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="text-xs font-semibold text-blue-600 uppercase mb-1">Coût par portion</div>
                            <div className="text-2xl font-bold text-blue-900">{portionCost.toFixed(2)} €</div>
                            <div className="text-xs text-blue-400 mt-1">Total: {totalCost.toFixed(2)} €</div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Prix de vente cible (TTC)</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full rounded-lg border-gray-300 border px-3 py-2 pl-8 font-bold text-lg"
                                    value={formData.sellingPrice}
                                    onChange={e => setFormData({ ...formData, sellingPrice: parseFloat(e.target.value) })}
                                />
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">€</span>
                            </div>
                        </div>
                        <div className={`p-4 rounded-lg border ${margin < 70 ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
                            <div className={`text-xs font-semibold uppercase mb-1 ${margin < 70 ? 'text-red-600' : 'text-green-600'}`}>Marge Brute</div>
                            <div className={`text-2xl font-bold ${margin < 70 ? 'text-red-900' : 'text-green-900'}`}>{margin.toFixed(1)} %</div>
                            <div className="text-xs text-gray-500 mt-1">Objectif: &gt; 70%</div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-white">
                    <Button variant="secondary" onClick={onClose}>Annuler</Button>
                    <Button onClick={handleSubmit}>
                        <Save size={18} className="mr-2" />
                        Enregistrer Recette
                    </Button>
                </div>
            </div>
        </div>
    );
}

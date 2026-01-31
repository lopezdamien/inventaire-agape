import React, { useState } from 'react';
import { useInventoryStore } from '../stores/useInventoryStore';
import { Search, ArrowRightLeft, Package } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import StockMovementModal from '../components/stocks/StockMovementModal';

export default function Stocks() {
    const { ingredients } = useInventoryStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIngredient, setSelectedIngredient] = useState(null);

    // Filter
    const filteredIngredients = ingredients.filter(ing =>
        ing.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Valuation
    const totalValue = filteredIngredients.reduce((acc, ing) => {
        return acc + (ing.stock * ing.price);
    }, 0);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Stocks & Inventaires</h1>
                    <p className="text-gray-500">Suivez vos niveaux de stock et la valeur de votre inventaire</p>
                </div>
                <div className="bg-blue-50 border border-blue-100 px-6 py-3 rounded-xl flex flex-col items-end">
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Valeur en Stock</span>
                    <span className="text-2xl font-bold text-blue-800">{totalValue.toFixed(2)} €</span>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                {/* Toolbar */}
                <div className="p-4 border-b border-gray-100 flex gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-primary"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                            <tr>
                                <th className="px-6 py-4">Nom</th>
                                <th className="px-6 py-4">Catégorie</th>
                                <th className="px-6 py-4">Stock Théorique</th>
                                <th className="px-6 py-4">Valeur</th>
                                <th className="px-6 py-4 text-right">Mouvement</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredIngredients.map((ing) => (
                                <tr key={ing.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{ing.name}</td>
                                    <td className="px-6 py-4">
                                        <Badge>{ing.category}</Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`font-bold ${ing.stock <= 0 ? 'text-red-500' : 'text-gray-800'}`}>
                                            {ing.stock} {ing.unit}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">
                                        {(ing.stock * ing.price).toFixed(2)} €
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => setSelectedIngredient(ing)}
                                            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80"
                                        >
                                            <ArrowRightLeft size={16} />
                                            Gérer Stock
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredIngredients.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-500">Aucun ingrédient</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <StockMovementModal
                isOpen={!!selectedIngredient}
                ingredient={selectedIngredient}
                onClose={() => setSelectedIngredient(null)}
            />
        </div>
    );
}

import React, { useState } from 'react';
import { useInventoryStore } from '../../stores/useInventoryStore';
import { X, ArrowDown, ArrowUp, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export default function StockMovementModal({ isOpen, onClose, ingredient }) {
    const { updateStock } = useInventoryStore();
    const [movementType, setMovementType] = useState('in'); // 'in' (Achat/Prod) or 'out' (Perte/Vente)
    const [quantity, setQuantity] = useState('');
    const [reason, setReason] = useState('Livraison');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!ingredient) return;

        const currentStock = parseFloat(ingredient.stock) || 0;
        const qty = parseFloat(quantity);

        let newStock = currentStock;
        if (movementType === 'in') {
            newStock += qty;
        } else {
            newStock -= qty;
        }

        // Update store (we could log transaction history here too if we had a transactions store)
        updateStock(ingredient.id, newStock);
        onClose();
        setQuantity('');
    };

    if (!isOpen || !ingredient) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">Mouvement de Stock</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 bg-gray-50 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="font-bold text-lg">{ingredient.name}</div>
                        <div className="bg-white px-3 py-1 rounded border border-gray-200 text-sm">
                            Stock actuel: <b>{ingredient.stock} {ingredient.unit}</b>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => setMovementType('in')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 font-medium transition-colors ${movementType === 'in'
                                    ? 'border-green-500 bg-green-50 text-green-700'
                                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                }`}
                        >
                            <ArrowDown size={20} /> Entrée
                        </button>
                        <button
                            type="button"
                            onClick={() => setMovementType('out')}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 font-medium transition-colors ${movementType === 'out'
                                    ? 'border-red-500 bg-red-50 text-red-700'
                                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                }`}
                        >
                            <ArrowUp size={20} /> Sortie
                        </button>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Quantité ({ingredient.unit})
                        </label>
                        <input
                            type="number"
                            step="0.001"
                            required
                            autoFocus
                            className="w-full rounded-lg border-gray-300 border px-3 py-2 text-lg font-bold"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Motif</label>
                        <select
                            className="w-full rounded-lg border-gray-300 border px-3 py-2"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        >
                            {movementType === 'in' ? (
                                <>
                                    <option value="Livraison">Livraison Fournisseur</option>
                                    <option value="Inventaire">Correction Inventaire (+)</option>
                                    <option value="Retour">Retour Production</option>
                                </>
                            ) : (
                                <>
                                    <option value="Production">Production</option>
                                    <option value="Perte">Perte / Gaspi</option>
                                    <option value="Inventaire">Correction Inventaire (-)</option>
                                </>
                            )}
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="secondary" onClick={onClose}>Annuler</Button>
                        <Button type="submit" variant="primary">Valider</Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

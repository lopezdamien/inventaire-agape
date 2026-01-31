import React, { useState } from 'react';
import { useInventoryStore } from '../../stores/useInventoryStore';
import { Button } from '../ui/Button';
import { Trash2, Copy, Plus } from 'lucide-react';

export default function BulkIngredientAdd({ onCancel, onSuccess }) {
    const { addIngredient, categories, suppliers } = useInventoryStore();

    // Initial row state
    const emptyRow = {
        id: Date.now(),
        name: '',
        tva: 5.5,
        category: '',
        supplier: '',
        price: 0,
        unitType: 'kg',
        quantityPerPackage: 1,
        unit: 'kg',
        traceability: false
    };

    const [rows, setRows] = useState([emptyRow]);

    const handleChange = (id, field, value) => {
        setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
    };

    const addRow = () => {
        setRows([...rows, { ...emptyRow, id: Date.now() + Math.random() }]);
    };

    const removeRow = (id) => {
        if (rows.length > 1) {
            setRows(rows.filter(row => row.id !== id));
        }
    };

    const duplicateRow = (row) => {
        setRows([...rows, { ...row, id: Date.now() + Math.random(), name: row.name + ' (copy)' }]);
    };

    const handleSubmit = () => {
        // Validate rows
        const validRows = rows.filter(r => r.name.trim() !== '');
        if (validRows.length === 0) return;

        validRows.forEach(row => {
            // Remove temp id
            const { id, ...ingredientData } = row;
            addIngredient(ingredientData);
        });

        if (onSuccess) onSuccess();
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-bold">Ajouter de multiples ingrédients</h2>
                <div className="flex gap-2">
                    <Button variant="secondary" className="bg-blue-100 text-blue-700" onClick={() => {
                        for (let i = 0; i < 3; i++) addRow();
                    }}>+3 Lignes</Button>
                </div>
            </div>

            <div className="flex-1 overflow-x-auto p-4">
                <table className="w-full min-w-[1200px]">
                    <thead>
                        <tr className="text-left text-sm text-gray-500">
                            <th className="p-2">Désignation *</th>
                            <th className="p-2 w-24">TVA</th>
                            <th className="p-2 w-40">Catégorie</th>
                            <th className="p-2 w-40">Fournisseur</th>
                            <th className="p-2 w-24">Prix HT</th>
                            <th className="p-2 w-32">Type</th>
                            <th className="p-2 w-24">Quantité</th>
                            <th className="p-2 w-20">Unité</th>
                            <th className="p-2 w-20 text-center">Traça.</th>
                            <th className="p-2 w-20">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                                <td className="p-2">
                                    <input
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.name}
                                        onChange={e => handleChange(row.id, 'name', e.target.value)}
                                        placeholder="Nom..."
                                    />
                                </td>
                                <td className="p-2">
                                    <select
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.tva}
                                        onChange={e => handleChange(row.id, 'tva', e.target.value)}
                                    >
                                        <option value="5.5">5.5%</option>
                                        <option value="10">10%</option>
                                        <option value="20">20%</option>
                                    </select>
                                </td>
                                <td className="p-2">
                                    <select
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.category}
                                        onChange={e => handleChange(row.id, 'category', e.target.value)}
                                    >
                                        <option value="">-</option>
                                        {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                    </select>
                                </td>
                                <td className="p-2">
                                    <select
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.supplier}
                                        onChange={e => handleChange(row.id, 'supplier', e.target.value)}
                                    >
                                        <option value="">-</option>
                                        {suppliers.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                                    </select>
                                </td>
                                <td className="p-2">
                                    <input
                                        type="number"
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.price}
                                        onChange={e => handleChange(row.id, 'price', e.target.value)}
                                    />
                                </td>
                                <td className="p-2">
                                    <select
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.unitType}
                                        onChange={e => handleChange(row.id, 'unitType', e.target.value)}
                                    >
                                        <option value="kg">Poids (kg)</option>
                                        <option value="l">Volume (l)</option>
                                        <option value="unity">Unité</option>
                                    </select>
                                </td>
                                <td className="p-2">
                                    <input
                                        type="number"
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.quantityPerPackage}
                                        onChange={e => handleChange(row.id, 'quantityPerPackage', e.target.value)}
                                    />
                                </td>
                                <td className="p-2">
                                    <input
                                        className="w-full px-2 py-1 border rounded"
                                        value={row.unit}
                                        onChange={e => handleChange(row.id, 'unit', e.target.value)}
                                        placeholder="kg"
                                    />
                                </td>
                                <td className="p-2 text-center">
                                    <input
                                        type="checkbox"
                                        checked={row.traceability}
                                        onChange={e => handleChange(row.id, 'traceability', e.target.checked)}
                                    />
                                </td>
                                <td className="p-2 flex gap-1">
                                    <button onClick={() => duplicateRow(row)} className="text-gray-400 hover:text-blue-500 p-1"><Copy size={16} /></button>
                                    <button onClick={() => removeRow(row.id)} className="text-gray-400 hover:text-red-500 p-1"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <Button variant="ghost" onClick={addRow} className="mt-2 text-primary">
                    <Plus size={16} className="mr-1" /> Ajouter une ligne
                </Button>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-between items-center bg-gray-50">
                <Button variant="ghost" onClick={() => setRows(rows.filter(r => r.name !== ''))} className="text-red-500 hover:text-red-600">
                    Nettoyer les lignes inutiles
                </Button>
                <div className="flex gap-3">
                    <Button variant="secondary" onClick={onCancel}>Annuler</Button>
                    <Button onClick={handleSubmit}>Créer les ingrédients</Button>
                </div>
            </div>
        </div>
    );
}

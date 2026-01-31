import React, { useState } from 'react';
import { useInventoryStore } from '../../stores/useInventoryStore';
import { Button } from '../ui/Button';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function SupplierManager() {
    const { suppliers, addSupplier, deleteSupplier } = useInventoryStore();
    const [isAdding, setIsAdding] = useState(false);

    // Placeholder form state - expand as needed
    const [newSupplier, setNewSupplier] = useState({ name: '', phone: '', email: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        addSupplier(newSupplier);
        setNewSupplier({ name: '', phone: '', email: '' });
        setIsAdding(false);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Fournisseurs</h2>
                <Button onClick={() => setIsAdding(!isAdding)}>
                    <Plus size={20} className="mr-2" />
                    Ajouter un fournisseur
                </Button>
            </div>

            {isAdding && (
                <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Nom</label>
                            <input
                                required
                                type="text"
                                className="w-full px-3 py-2 border rounded-lg"
                                value={newSupplier.name}
                                onChange={e => setNewSupplier({ ...newSupplier, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Téléphone</label>
                            <input
                                type="tel"
                                className="w-full px-3 py-2 border rounded-lg"
                                value={newSupplier.phone}
                                onChange={e => setNewSupplier({ ...newSupplier, phone: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                className="w-full px-3 py-2 border rounded-lg"
                                value={newSupplier.email}
                                onChange={e => setNewSupplier({ ...newSupplier, email: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="secondary" onClick={() => setIsAdding(false)}>Annuler</Button>
                        <Button type="submit">Enregistrer</Button>
                    </div>
                </form>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                        <tr>
                            <th className="px-6 py-4">Nom</th>
                            <th className="px-6 py-4">Téléphone</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {suppliers.length === 0 ? (
                            <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">Aucun fournisseur enregistré.</td></tr>
                        ) : (
                            suppliers.map((sup) => (
                                <tr key={sup.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium">{sup.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{sup.phone || '-'}</td>
                                    <td className="px-6 py-4 text-gray-600">{sup.email || '-'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => deleteSupplier(sup.id)} className="text-gray-400 hover:text-red-500">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

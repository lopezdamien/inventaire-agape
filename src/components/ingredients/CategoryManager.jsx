import React, { useState } from 'react';
import { useInventoryStore } from '../../stores/useInventoryStore';
import { Button } from '../ui/Button';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import { Badge } from '../ui/Badge';

export default function CategoryManager() {
    const { categories, addCategory, updateCategory, deleteCategory } = useInventoryStore();
    const [isEditing, setIsEditing] = useState(null);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [editName, setEditName] = useState('');

    const handleAdd = () => {
        if (newCategoryName.trim()) {
            addCategory({ name: newCategoryName, icon: 'box', exportActive: true });
            setNewCategoryName('');
        }
    };

    const startEdit = (cat) => {
        setIsEditing(cat.id);
        setEditName(cat.name);
    };

    const saveEdit = (id) => {
        if (editName.trim()) {
            updateCategory(id, { name: editName });
            setIsEditing(null);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4">Catégories d'ingrédients</h2>

            <div className="flex gap-4 mb-6">
                <input
                    type="text"
                    placeholder="Nouvelle catégorie..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                />
                <Button onClick={handleAdd}>
                    <Plus size={20} className="mr-2" />
                    Ajouter
                </Button>
            </div>

            <div className="space-y-2">
                {categories.map((cat) => (
                    <div key={cat.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
                        {isEditing === cat.id ? (
                            <div className="flex items-center gap-2 flex-1">
                                <input
                                    type="text"
                                    className="flex-1 px-2 py-1 border rounded"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                />
                                <button onClick={() => saveEdit(cat.id)} className="text-green-600"><Check size={18} /></button>
                                <button onClick={() => setIsEditing(null)} className="text-red-500"><X size={18} /></button>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">📦</span> {/* Placeholder icon */}
                                    <span className="font-medium">{cat.name}</span>
                                    <Badge color={cat.exportActive ? 'green' : 'gray'}>
                                        {cat.exportActive ? 'Actif export' : 'Inactif'}
                                    </Badge>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => startEdit(cat)} className="p-1 text-gray-400 hover:text-primary">
                                        <Edit2 size={18} />
                                    </button>
                                    <button onClick={() => deleteCategory(cat.id)} className="p-1 text-gray-400 hover:text-red-500">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

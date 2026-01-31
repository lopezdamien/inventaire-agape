import React, { useState } from 'react';
import { useInventoryStore } from '../stores/useInventoryStore';
import { Search, Edit2, Trash2, Plus, Box, Truck, Grid, List } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import CategoryManager from '../components/ingredients/CategoryManager';
import SupplierManager from '../components/ingredients/SupplierManager';
import IngredientForm from '../components/ingredients/IngredientForm';
import BulkIngredientAdd from '../components/ingredients/BulkIngredientAdd';
import IngredientModal from '../components/ingredients/IngredientModal'; // Keep for editing existing items via modal if needed, or replace with Form

export default function Ingredients() {
    const { ingredients, deleteIngredient } = useInventoryStore();
    const [activeTab, setActiveTab] = useState('list'); // list, add, add_multiple, categories, suppliers
    const [searchTerm, setSearchTerm] = useState('');
    const [editingIngredient, setEditingIngredient] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    // Filter ingredients for the list view
    const filteredIngredients = ingredients.filter(ing =>
        ing.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ing.supplier?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (ingredient) => {
        setEditingIngredient(ingredient);
        setIsEditModalOpen(true);
    };

    const handleDelete = (id) => {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet ingrédient ?')) {
            deleteIngredient(id);
        }
    };

    // Sub-Navigation Tabs
    const tabs = [
        { id: 'list', label: 'Ingrédients', icon: List },
        { id: 'add', label: 'Ajouter', icon: Plus },
        { id: 'add_multiple', label: 'Ajout multiple', icon: Grid },
        // { id: 'import', label: 'Import', icon: Upload }, // Future
        { id: 'categories', label: 'Catégories', icon: Box },
        { id: 'suppliers', label: 'Fournisseurs', icon: Truck },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Header Area */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Ingrédients</h1>
                {/* Custom Tab Bar */}
                <div className="flex border-b border-gray-200">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 font-medium text-sm border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1">
                {activeTab === 'list' && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                        {/* Toolbar */}
                        <div className="p-4 border-b border-gray-100 flex gap-4 bg-white">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Rechercher un ingrédient..."
                                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-primary"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2">
                                <Button onClick={() => setActiveTab('add')}>
                                    <Plus size={20} className="mr-2" /> Nouveau
                                </Button>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 border-b border-gray-100 text-gray-600 font-medium text-sm">
                                    <tr>
                                        <th className="px-6 py-4">Nom / Ref</th>
                                        <th className="px-6 py-4">Catégorie</th>
                                        <th className="px-6 py-4">Fournisseur</th>
                                        <th className="px-6 py-4">Prix / Unité</th>
                                        <th className="px-6 py-4">Stock</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {filteredIngredients.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                                                Aucun ingrédient trouvé. Commencez par en ajouter un !
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredIngredients.map((ing) => (
                                            <tr key={ing.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-gray-900">{ing.name}</div>
                                                    {ing.code && <div className="text-xs text-gray-500">Ref: {ing.code}</div>}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <Badge color="blue">{ing.category || 'Non classé'}</Badge>
                                                </td>
                                                <td className="px-6 py-4 text-gray-600">{ing.supplier || '-'}</td>
                                                <td className="px-6 py-4 font-mono text-sm">
                                                    {ing.price} € / {ing.unit}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`font-bold ${ing.stock <= 0 ? 'text-red-500' : 'text-green-600'}`}>
                                                        {ing.stock} {ing.unit}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right flex justify-end gap-2">
                                                    <button onClick={() => handleEdit(ing)} className="p-1 text-gray-400 hover:text-primary transition-colors">
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button onClick={() => handleDelete(ing.id)} className="p-1 text-gray-400 hover:text-red-500 transition-colors">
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
                )}

                {activeTab === 'add' && (
                    <IngredientForm
                        onCancel={() => setActiveTab('list')}
                        onSuccess={() => setActiveTab('list')}
                    />
                )}

                {activeTab === 'add_multiple' && (
                    <BulkIngredientAdd
                        onCancel={() => setActiveTab('list')}
                        onSuccess={() => setActiveTab('list')}
                    />
                )}

                {activeTab === 'categories' && <CategoryManager />}
                {activeTab === 'suppliers' && <SupplierManager />}
            </div>

            {/* Modal for editing (keeping the old modal logic for quick edits from list) */}
            {/* Ideally we would reuse IngredientForm in edit mode, but for now we keep the modal or user might want to redirect to edit page */}
            <IngredientModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                ingredientToEdit={editingIngredient}
            // Pass new stores data if needed, but Modal probably uses store directly
            />
        </div>
    );
}

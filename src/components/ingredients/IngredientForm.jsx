import React, { useState, useEffect } from 'react';
import { useInventoryStore } from '../../stores/useInventoryStore';
import { Button } from '../ui/Button';

export default function IngredientForm({ initialData = null, onCancel, onSuccess }) {
    const { addIngredient, updateIngredient, categories, suppliers } = useInventoryStore();

    // Default empty state
    const defaultData = {
        name: '',
        code: '',
        tva: 5.5,
        category: '',
        supplier: '',
        supplierRef: '',
        price: 0,
        unit: 'kg',
        unitType: 'kg',
        quantityPerPackage: 1,
        traceability: false,
        allergens: []
    };

    const [formData, setFormData] = useState(defaultData);

    // Load initial data if provided (Edit Mode)
    useEffect(() => {
        if (initialData) {
            setFormData({ ...defaultData, ...initialData });
        } else {
            setFormData(defaultData);
        }
    }, [initialData]);

    const isEditMode = !!initialData;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditMode) {
            updateIngredient(initialData.id, formData);
        } else {
            addIngredient(formData);
        }
        if (onSuccess) onSuccess();
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-4xl mx-auto h-full overflow-y-auto">
            <h2 className="text-xl font-bold mb-6">{isEditMode ? 'Modifier l\'ingrédient' : 'Créer un ingrédient'}</h2>

            {/* General Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Nom *</label>
                    <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
                        placeholder="Ex: Tomates"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Code interne</label>
                        <input
                            name="code"
                            value={formData.code}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">TVA</label>
                        <select
                            name="tva"
                            value={formData.tva}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                            <option value="5.5">5.5 %</option>
                            <option value="10">10 %</option>
                            <option value="20">20 %</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Categorization */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Catégorie</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                        <option value="">Sélectionner</option>
                        {categories.map(cat => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Allergènes</label>
                    <div className="text-sm text-gray-500 italic">Module allergènes à venir...</div>
                </div>
            </div>

            {/* Supplier Info */}
            <div className="p-4 bg-gray-50 rounded-lg mb-6 border border-gray-100">
                <h3 className="font-semibold mb-4 text-gray-800">Fournisseur</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Fournisseur</label>
                        <select
                            name="supplier"
                            value={formData.supplier}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                            <option value="">Sélectionner</option>
                            {suppliers.map(sup => (
                                <option key={sup.id} value={sup.name}>{sup.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Prix Achat HT</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Référence Fournisseur</label>
                        <input
                            name="supplierRef"
                            value={formData.supplierRef}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                    </div>
                </div>
            </div>

            {/* Unit Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Type d'achat</label>
                    <select
                        name="unitType"
                        value={formData.unitType}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                        <option value="kg">Au poids (kg)</option>
                        <option value="l">Au volume (l)</option>
                        <option value="unity">À l'unité</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Quantité par unité d'achat</label>
                    <div className="flex items-center">
                        <input
                            type="number"
                            name="quantityPerPackage"
                            value={formData.quantityPerPackage}
                            onChange={handleChange}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg"
                        />
                        <span className="bg-gray-100 px-3 py-2 border border-l-0 border-gray-300 rounded-r-lg text-gray-600">
                            {formData.unitType}
                        </span>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Unité de stock</label>
                    <input
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        placeholder="kg, l, pce..."
                    />
                </div>
            </div>

            <div className="mb-8">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        name="traceability"
                        checked={formData.traceability}
                        onChange={handleChange}
                        className="w-5 h-5 text-primary rounded focus:ring-primary"
                    />
                    <span className="text-gray-700 font-medium">Activer la traçabilité (DLC, Lot)</span>
                </label>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
                <Button variant="secondary" type="button" onClick={onCancel}>Annuler</Button>
                <Button type="submit">{isEditMode ? 'Enregistrer' : 'Créer Ingrédient'}</Button>
            </div>
        </form>
    );
}

import React from 'react';
import { X } from 'lucide-react';
import IngredientForm from './IngredientForm';

export default function IngredientModal({ isOpen, onClose, ingredientToEdit = null }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 p-2 bg-white/80 rounded-full"
                >
                    <X size={24} />
                </button>

                <div className="flex-1 overflow-y-auto">
                    <IngredientForm
                        initialData={ingredientToEdit}
                        onCancel={onClose}
                        onSuccess={onClose}
                    />
                </div>
            </div>
        </div>
    );
}

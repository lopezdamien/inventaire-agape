import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingBasket, Calculator, Package, Menu, Settings } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                ? 'bg-primary/10 text-primary font-medium'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`
        }
    >
        <Icon size={20} />
        <span>{label}</span>
    </NavLink>
);

export const Layout = ({ children }) => {
    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10">
                <div className="h-16 flex items-center px-6 border-b border-gray-100">
                    <span className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Package className="text-primary" />
                        Ratatool Clone
                    </span>
                </div>

                <nav className="p-4 space-y-1">
                    <SidebarItem to="/" icon={LayoutDashboard} label="Tableau de bord" />
                    <SidebarItem to="/ingredients" icon={ShoppingBasket} label="Ingrédients" />
                    <SidebarItem to="/recipes" icon={Calculator} label="Fiches Techniques" />
                    <SidebarItem to="/stocks" icon={Package} label="Stocks" />
                    <SidebarItem to="/menus" icon={Menu} label="Menus" />
                    <div className="pt-8">
                        <SidebarItem to="/settings" icon={Settings} label="Paramètres" />
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

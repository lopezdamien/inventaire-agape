import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import Ingredients from './pages/Ingredients';
import Stocks from './pages/Stocks';
import Recipes from './pages/Recipes';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<div className="font-medium text-gray-500">Tableau de bord (À venir)</div>} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/menus" element={<div className="font-medium text-gray-500">Module Menus (À développer)</div>} />
          <Route path="/settings" element={<div className="font-medium text-gray-500">Paramètres (À développer)</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

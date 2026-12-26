import { useState } from 'react';
import { CartProvider } from '@/contexts/CartContext';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import HeroBanner from '@/sections/HeroBanner';
import CategoriasSection from '@/sections/CategoriasSection';
import ProdutosSection from '@/sections/ProdutosSection';
import SobreSection from '@/sections/SobreSection';
import EntregaSection from '@/sections/EntregaSection';
import DepoimentosSection from '@/sections/DepoimentosSection';
import ContatoSection from '@/sections/ContatoSection';
import AdminPage from '@/pages/AdminPage';

function LojaPage() {
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>();

  const selecionarCategoria = (slug: string) => {
    setCategoriaFiltro(slug);
    document.querySelector('#produtos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <Navbar />
      <main>
        <HeroBanner />
        <CategoriasSection onCategoriaClick={selecionarCategoria} />
        <ProdutosSection categoriaFiltro={categoriaFiltro} />
        <SobreSection />
        <EntregaSection />
        <DepoimentosSection />
        <ContatoSection />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}

export default function App() {
  return window.location.pathname.startsWith('/admin') ? <AdminPage /> : <LojaPage />;
}

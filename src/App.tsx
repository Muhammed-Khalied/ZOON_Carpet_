import React from 'react';
import { AppProvider } from './context/AppContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryBar } from './components/CategoryBar';
import { CarpetGrid } from './components/CarpetGrid';
import { RoomBundlesBanner } from './components/RoomBundlesBanner';
import { WhyCarpetZoone } from './components/WhyCarpetZoone';
import { ShowroomsSection } from './components/ShowroomsSection';
import { Footer } from './components/Footer';
import { CustomizeModal } from './components/CustomizeModal';
import { BranchModal } from './components/BranchModal';
import { CartDrawer } from './components/CartDrawer';
import { MobileCartBar } from './components/MobileCartBar';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#FFFDF9] text-[#1A1A1A]">
          <Navbar />
          <main>
            <Hero />
            <CategoryBar />
            <CarpetGrid />
            <RoomBundlesBanner />
            <WhyCarpetZoone />
            <ShowroomsSection />
          </main>
          <Footer />

          {/* Interactive Modals & Drawers */}
          <CustomizeModal />
          <BranchModal />
          <CartDrawer />
          <MobileCartBar />
        </div>
      </CartProvider>
    </AppProvider>
  );
};

export default App;

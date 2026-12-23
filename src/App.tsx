import { BookOpen, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { AmbienceSection } from './components/AmbienceSection';
import { Footer } from './components/Footer';
import { FullMenuModal, type MenuModalTab } from './components/FullMenuModal';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LightboxModal, type LightboxSlide } from './components/LightboxModal';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { VisitSection } from './components/VisitSection';
import { CAFE_INFO, CAFE_PHOTOS, type MenuCategoryId } from './data/cafeData';

const GALLERY_SLIDES: LightboxSlide[] = CAFE_PHOTOS.map((photo) => ({
  src: photo.src,
  alt: photo.alt,
  title: photo.title,
  caption: photo.caption,
}));

export default function App() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [menuModalTab, setMenuModalTab] = useState<MenuModalTab>('list');
  const [menuModalCategory, setMenuModalCategory] = useState<MenuCategoryId>('all');

  const openFullMenu = (category: MenuCategoryId = 'all') => {
    setMenuModalTab('list');
    setMenuModalCategory(category);
    setMenuModalOpen(true);
  };

  const openMenuCard = () => {
    setMenuModalTab('card');
    setMenuModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0e0c0a] text-[#f5efe4]">
      <Navbar onOpenFullMenu={() => openFullMenu('all')} />

      <main>
        <Hero onOpenFullMenu={() => openFullMenu('all')} />
        <AmbienceSection onSelectPhoto={(idx) => setGalleryIndex(idx)} />
        <MenuSection onOpenFullMenu={openFullMenu} onOpenMenuCard={openMenuCard} />
        <GallerySection onSelectPhoto={(idx) => setGalleryIndex(idx)} />
        <VisitSection />
      </main>

      <Footer />

      {/* Compact mobile-only bottom quick bar (<7% viewport height, hidden on desktop) */}
      <nav
        aria-label="Quick cafe actions"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[#f5efe4]/12 bg-[#0e0c0a]/96 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid grid-cols-3 h-[54px] divide-x divide-[#f5efe4]/10">
          <a
            href={CAFE_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#e0d8cc] active:bg-[#f5efe4]/8 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#e0d8cc] active:bg-[#f5efe4]/8 transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-[#d9a84e]" aria-hidden="true" />
            <span>Directions</span>
          </a>
          <button
            type="button"
            onClick={() => openFullMenu('all')}
            className="flex items-center justify-center gap-1.5 bg-[#d9a84e]/14 text-xs font-semibold text-[#e7be6a] active:bg-[#d9a84e]/25 transition-colors cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </nav>

      {/* Full Menu Modal (interactive full list + zoomable printed menu card) */}
      <FullMenuModal
        isOpen={menuModalOpen}
        initialTab={menuModalTab}
        initialCategory={menuModalCategory}
        onClose={() => setMenuModalOpen(false)}
      />

      {/* Interior gallery lightbox */}
      <LightboxModal
        slides={GALLERY_SLIDES}
        activeIndex={galleryIndex}
        onClose={() => setGalleryIndex(null)}
        onChangeIndex={(idx) => setGalleryIndex(idx)}
      />
    </div>
  );
}

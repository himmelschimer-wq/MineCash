import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MODS } from '../data/mods';
import ModDetails from '../components/mods/ModDetails';

const ModShowcase = lazy(() => import('../components/mods/ModShowcase'));

function ShowcaseFallback() {
  return (
    <div className="min-h-[70vh] py-24 px-4 flex items-center justify-center bg-[#050B08]">
      <div className="glass-panel rounded-2xl px-6 py-4 font-mono-tech text-xs text-[#B6FF5C]">
        LOADING 3D MODPACK ENVIRONMENT...
      </div>
    </div>
  );
}

export default function ModpackPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedMod, setSelectedMod] = useState(null);

  useEffect(() => {
    if (slug) {
      const found = MODS.find((m) => m.slug === slug);
      setSelectedMod(found || null);
    } else {
      setSelectedMod(null);
    }
  }, [slug]);

  const handleSelectMod = (mod) => {
    setSelectedMod(mod);
    navigate(`/mods/${mod.slug}`);
  };

  const handleCloseMod = () => {
    setSelectedMod(null);
    navigate('/modpack');
  };

  const handleScrollToInstall = () => {
    navigate('/install');
  };

  return (
    <div className="pt-16 min-h-[85vh] bg-[#050B08]">
      <Suspense fallback={<ShowcaseFallback />}>
        <ModShowcase onSelectMod={handleSelectMod} />
      </Suspense>

      <ModDetails
        mod={selectedMod}
        onClose={handleCloseMod}
        onScrollToInstall={handleScrollToInstall}
      />
    </div>
  );
}

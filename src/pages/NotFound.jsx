import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import Button from '../components/Button';
import ParticleBackground from '../components/common/ParticleBackground';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050B08] text-[#F3F7F2] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <ParticleBackground count={20} />

      <div className="relative z-10 text-center max-w-lg">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#102B1B] border border-[#00C878]/40 flex items-center justify-center">
          <Compass className="w-8 h-8 text-[#B6FF5C]" />
        </div>
        <h1 className="font-display text-7xl sm:text-8xl emerald-gradient-text leading-none">
          404
        </h1>
        <h2 className="font-heading font-bold text-2xl text-[#F3F7F2] mt-3">
          Uncharted Chunk
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#9AA89E]">
          The coordinate you requested does not exist in this dimension. Return to spawn to
          continue your challenge.
        </p>
        <div className="mt-8 flex justify-center">
          <Button variant="primary" icon={ArrowLeft} onClick={() => navigate('/')}>
            Return to Spawn
          </Button>
        </div>
      </div>
    </div>
  );
}

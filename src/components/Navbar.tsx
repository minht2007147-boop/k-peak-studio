import React from 'react';
import type { User } from 'firebase/auth';
import { BookMarked, Cloud, FolderUp, Headphones } from 'lucide-react';

interface NavbarProps {
  srsCount: number;
  loadedTrackCount: number;
  user: User | null;
  onOpenTracks: () => void;
  onOpenProfile: () => void;
  onOpenStudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  srsCount,
  loadedTrackCount,
  user,
  onOpenTracks,
  onOpenProfile,
  onOpenStudio,
}) => {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.07] bg-[#06070A]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-xs font-extrabold text-zinc-950">
            K
          </span>
          <span className="tracking-tight">K-Peak Studio</span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            id="btn-open-track-library"
            type="button"
            onClick={onOpenTracks}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.09] sm:px-3.5"
          >
            <Headphones className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden md:inline">Kho Track MP3</span>
            <span className="md:hidden">MP3</span>
            {loadedTrackCount > 0 && (
              <span className="rounded-full bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">
                {loadedTrackCount}
              </span>
            )}
          </button>

          <button
            id="btn-open-profile-srs"
            type="button"
            onClick={onOpenProfile}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.09] sm:px-3.5"
          >
            {user ? (
              <Cloud className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <BookMarked className="h-3.5 w-3.5 text-rose-400" />
            )}
            <span className="hidden sm:inline">
              {user ? user.displayName?.split(' ')[0] || 'Cloud SRS' : 'Hồ sơ & Sổ SRS'}
            </span>
            <span className="sm:hidden">SRS</span>
            {srsCount > 0 && (
              <span className="rounded-full bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-bold text-rose-300">
                {srsCount}
              </span>
            )}
          </button>

          <button
            id="btn-open-unit-studio"
            type="button"
            onClick={onOpenStudio}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200 sm:px-4"
          >
            <FolderUp className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Nạp Audio / JSON</span>
            <span className="sm:hidden">Nạp</span>
          </button>
        </div>
      </div>
    </header>
  );
};

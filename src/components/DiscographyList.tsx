'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, Volume2, Disc, Music, Loader2, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useMusic } from '@/context/MusicContext';
import { getTrackLyrics } from '@/lib/lyrics';
import { Track } from '@/types';

function formatDisplayTrackTitle(title: string): string {
  return title.replace(/^\d+\s*[-–.]?\s*/, '').trim() || title;
}

function getTrackUniqueKey(albumTitle: string | undefined, track: Track): string {
  return track.id || track.src || `${albumTitle || 'album'}-${track.title}`;
}

export default function DiscographyList() {
  const {
    currentTrack,
    isPlaying,
    isBuffering,
    albums,
    isLoadingAlbums,
    playTrack,
    togglePlay,
    setIsPlaying,
  } = useMusic();

  const [expandedTrackKey, setExpandedTrackKey] = useState<string | null>(null);

  // Lista com todas as músicas de todos os álbuns combinadas para a playlist contínua
  const allTracks = useMemo(() => {
    const list: Track[] = [];
    albums.forEach((album) => {
      if (album.tracks && album.tracks.length > 0) {
        album.tracks.forEach((t) => {
          list.push({
            ...t,
            album: album.title,
            coverUrl: t.coverUrl || album.coverUrl,
          });
        });
      }
    });
    return list;
  }, [albums]);

  // Abre automaticamente a letra sempre que a música atual mudar (fim da faixa ou botões do player).
  // Se a nova faixa não tiver letra (ou for instrumental/vinheta), fecha a anterior e não abre nada.
  useEffect(() => {
    if (!currentTrack) {
      setExpandedTrackKey(null);
      return;
    }

    const lyricsEntry = getTrackLyrics(currentTrack.album, currentTrack.title);
    if (lyricsEntry && !lyricsEntry.isInstrumental) {
      setExpandedTrackKey(getTrackUniqueKey(currentTrack.album, currentTrack));
    } else {
      setExpandedTrackKey(null);
    }
  }, [currentTrack?.id, currentTrack?.src, currentTrack?.album, currentTrack?.title]);

  return (
    <div className="relative z-10 space-y-8">
      {isLoadingAlbums && (
        <div className="flex items-center justify-center p-8 text-[#c8ff00] font-mono text-sm tracking-widest animate-pulse">
          <Disc size={20} className="animate-spin mr-3 text-[#8b0000]" />
          CARREGANDO DISCOGRAFIA E ÁUDIOS DO DRIVE...
        </div>
      )}

      {albums.map((album, index) => (
        <div
          key={album.id || album.title + index}
          className="bg-[#0f0f0f]/50 border border-[#1a1a1a] p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:border-[#8b0000]/60 hover:shadow-[0_0_25px_rgba(139,0,0,0.2)] transition-all duration-300 rounded-sm relative overflow-hidden group"
        >
          {/* Capa do Álbum (Real do Drive ou Fallback estilizado) */}
          <div className="w-full max-w-[280px] mx-auto md:mx-0 md:w-52 aspect-square bg-[#050505] border border-[#262626] group-hover:border-[#c8ff00] shrink-0 flex items-center justify-center relative overflow-hidden shadow-md transition-all">
            {album.coverUrl ? (
              <>
                <Image
                  src={album.coverUrl}
                  alt={`Capa do álbum ${album.title}`}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-tr from-[#050505] to-[#141414]">
                <Music size={28} className="text-[#8b0000] mb-2 opacity-50" />
                <span className="font-heading text-lg text-neutral-500 group-hover:text-[#c8ff00] transition-colors tracking-widest text-center">
                  ATROPINA
                </span>
                <span className="font-mono text-[9px] text-[#8b0000] tracking-widest uppercase text-center mt-1">
                  {album.type || 'Lançamento'}
                </span>
                <span className="font-heading text-sm text-[#c8ff00] text-center mt-3">{album.year}</span>
              </div>
            )}
          </div>

          {/* Detalhes do Álbum e Lista de Músicas */}
          <div className="flex-grow text-left flex flex-col justify-start min-w-0">
            <div className="flex items-baseline gap-3 mb-1">
              <h3 className="font-heading text-3xl md:text-4xl text-[#c8ff00] group-hover:text-[#c8ff00] transition-colors uppercase tracking-wider">
                {album.title}
              </h3>
            </div>

            <div className="flex gap-4 font-mono text-xs text-[#c8ff00]/70 mb-4">
              {album.year && <span>ANO: {album.year}</span>}
              {album.year && album.type && <span>•</span>}
              {album.type && <span className="uppercase">{album.type}</span>}
            </div>

            {/* Lista de Faixas com Play/Pause e Gaveta de Letras */}
            {album.tracks && album.tracks.length > 0 ? (
              <div className="mt-2 space-y-2 border-t border-[#1e1e1e] pt-4">
                <h4 className="text-[11px] font-mono text-[#c8ff00]/60 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                  <Disc size={13} className="text-[#8b0000]" />
                  Faixas disponíveis ({album.tracks.length}):
                </h4>
                <div className="grid grid-cols-1 gap-1.5">
                  {album.tracks.map((track, trackIdx) => {
                    const trackKey = getTrackUniqueKey(album.title, track);
                    const isThisCurrentTrack = Boolean(
                      currentTrack &&
                        ((Boolean(track.id) && currentTrack.id === track.id) ||
                          (Boolean(track.src) && currentTrack.src === track.src))
                    );
                    const isThisTrackBuffering = isBuffering && isThisCurrentTrack;
                    const isThisTrackPlaying = isPlaying && isThisCurrentTrack && !isThisTrackBuffering;

                    const lyricsEntry = getTrackLyrics(album.title, track.title);
                    const hasLyrics = Boolean(lyricsEntry && !lyricsEntry.isInstrumental);
                    const isExpanded = hasLyrics && expandedTrackKey === trackKey;
                    const displayTitle = formatDisplayTrackTitle(track.title);

                    const startThisTrack = () => {
                      const trackToPlay: Track = {
                        ...track,
                        album: album.title,
                        coverUrl: track.coverUrl || album.coverUrl,
                      };
                      if (isThisCurrentTrack) {
                        if (!isPlaying && !isThisTrackBuffering) {
                          setIsPlaying(true);
                        }
                      } else {
                        playTrack(trackToPlay, allTracks);
                      }
                    };

                    const handleRowClick = () => {
                      if (hasLyrics) {
                        if (isExpanded) {
                          setExpandedTrackKey(null);
                        } else {
                          setExpandedTrackKey(trackKey);
                          startThisTrack();
                        }
                      } else {
                        if (isThisCurrentTrack) {
                          if (isThisTrackBuffering) return;
                          togglePlay();
                        } else {
                          startThisTrack();
                        }
                      }
                    };

                    const handlePlayButtonClick = (e: React.MouseEvent) => {
                      e.stopPropagation();
                      if (isThisCurrentTrack) {
                        if (isThisTrackBuffering) return;
                        togglePlay();
                      } else {
                        if (hasLyrics) {
                          setExpandedTrackKey(trackKey);
                        }
                        startThisTrack();
                      }
                    };

                    return (
                      <div key={trackKey} className="flex flex-col">
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={handleRowClick}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleRowClick();
                            }
                          }}
                          aria-expanded={hasLyrics ? isExpanded : undefined}
                          className={`w-full flex items-center justify-between px-3 py-2.5 text-left font-mono text-xs border transition-all cursor-pointer select-none ${
                            isThisCurrentTrack || isExpanded
                              ? 'bg-[#c8ff00]/10 border-[#c8ff00] text-[#c8ff00]'
                              : 'bg-[#050505]/70 border-[#1a1a1a] text-[#c8ff00]/80 hover:border-[#c8ff00]/50 hover:text-[#c8ff00]'
                          }`}
                        >
                          <div className="flex items-center gap-3 truncate min-w-0">
                            <span className="text-[#8b0000] font-bold text-[11px] w-5 shrink-0">
                              {String(trackIdx + 1).padStart(2, '0')}
                            </span>
                            <span className="truncate">{displayTitle}</span>
                            {lyricsEntry && (
                              <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] uppercase tracking-widest border border-[#8b0000]/60 bg-[#8b0000]/15 text-[#c8ff00]/90 shrink-0">
                                {hasLyrics && <FileText size={10} className="text-[#c8ff00]" />}
                                {lyricsEntry.badgeLabel || (lyricsEntry.isInstrumental ? 'Instrumental' : 'Letra')}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 shrink-0 ml-3">
                            <button
                              type="button"
                              onClick={handlePlayButtonClick}
                              className="flex items-center gap-1.5 px-2 py-0.5 hover:text-[#c8ff00] transition-colors cursor-pointer"
                              aria-label={isThisTrackPlaying ? `Pausar ${displayTitle}` : `Tocar ${displayTitle}`}
                            >
                              {isThisTrackBuffering ? (
                                <span className="flex items-center gap-1.5 text-[#c8ff00] font-bold text-[11px]">
                                  <Loader2 size={13} className="animate-spin text-[#c8ff00]" />
                                  <span className="hidden sm:inline animate-pulse">CARREGANDO...</span>
                                </span>
                              ) : isThisTrackPlaying ? (
                                <span className="flex items-center gap-1.5 text-[#c8ff00] font-bold text-[11px]">
                                  <Volume2 size={14} className="animate-pulse" />
                                  <span className="hidden sm:inline">TOCANDO</span>
                                </span>
                              ) : isThisCurrentTrack ? (
                                <span className="flex items-center gap-1.5 text-[#c8ff00]/80 hover:text-[#c8ff00] text-[11px]">
                                  <Play size={12} />
                                  <span className="hidden sm:inline">CONTINUAR</span>
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5 text-neutral-400 hover:text-[#c8ff00] text-[11px]">
                                  <Play size={12} />
                                  <span className="hidden sm:inline">TOCAR</span>
                                </span>
                              )}
                            </button>

                            {hasLyrics && (
                              <span
                                className={`transition-transform duration-300 ${
                                  isExpanded ? 'rotate-180 text-[#c8ff00]' : 'text-neutral-500'
                                }`}
                                aria-hidden="true"
                              >
                                <ChevronDown size={15} />
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Painel Expansível para Baixo com a Letra Completa */}
                        {hasLyrics && lyricsEntry && (
                          <div
                            className={`grid transition-all duration-500 ease-out ${
                              isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="border-x border-b border-[#c8ff00]/40 bg-[#070707]/95 px-5 py-6 md:px-7 md:py-7 shadow-[inset_0_8px_24px_rgba(0,0,0,0.9)]">
                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1e1e1e] pb-4 mb-5">
                                  <div>
                                    <span className="block font-mono text-[10px] text-[#8b0000] font-bold uppercase tracking-[0.2em]">
                                      {album.title} • Faixa {String(trackIdx + 1).padStart(2, '0')}
                                    </span>
                                    <h5 className="font-heading text-2xl md:text-3xl text-[#c8ff00] uppercase tracking-wider mt-0.5">
                                      {lyricsEntry.title}
                                      {lyricsEntry.credit && (
                                        <span className="ml-2 font-mono text-xs text-[#c8ff00]/60 normal-case tracking-normal">
                                          ({lyricsEntry.credit})
                                        </span>
                                      )}
                                    </h5>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={handlePlayButtonClick}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#8b0000] bg-[#8b0000]/20 hover:bg-[#8b0000] text-[#c8ff00] hover:text-white font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      {isThisTrackBuffering ? (
                                        <>
                                          <Loader2 size={12} className="animate-spin" />
                                          <span>Carregando</span>
                                        </>
                                      ) : isThisTrackPlaying ? (
                                        <>
                                          <Pause size={12} />
                                          <span>Pausar</span>
                                        </>
                                      ) : (
                                        <>
                                          <Play size={12} />
                                          <span>Ouvir</span>
                                        </>
                                      )}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => setExpandedTrackKey(null)}
                                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#262626] hover:border-[#c8ff00]/60 text-neutral-400 hover:text-[#c8ff00] font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                                    >
                                      <span>Fechar</span>
                                      <ChevronUp size={13} />
                                    </button>
                                  </div>
                                </div>

                                <div className="border-l-2 border-[#8b0000]/70 pl-4 md:pl-6 font-body text-sm md:text-base text-[#f5f5f5]/90 leading-relaxed whitespace-pre-line select-text">
                                  {lyricsEntry.lyrics}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="text-sm text-[#c8ff00]/80 font-mono italic mt-2">
                Disponível nas plataformas digitais e mídias físicas.
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

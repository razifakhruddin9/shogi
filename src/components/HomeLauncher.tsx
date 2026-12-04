import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock,
  Cpu,
  FilePlus2,
  FolderOpen,
  Puzzle,
  Trash2,
} from 'lucide-react';
import { RecentGameRecord } from '../data/sampleGames';
import { useI18n } from '../i18n';
import { HeroBoardPreview } from './HeroBoardPreview';
import { ShogiKomaIcon } from './ShogiKomaIcon';

interface HomeLauncherProps {
  onPlayGame: () => void;
  onOpenAnalysis: () => void;
  onOpenRepertoire: () => void;
  onImportGame: () => void;
  onOpenPuzzles: () => void;
  recentGames: RecentGameRecord[];
  onOpenRecentGame: (game: RecentGameRecord) => void;
  onClearRecentGames: () => void;
}

export const HomeLauncher: React.FC<HomeLauncherProps> = ({
  onPlayGame,
  onOpenAnalysis,
  onOpenRepertoire,
  onImportGame,
  onOpenPuzzles,
  recentGames,
  onOpenRecentGame,
  onClearRecentGames,
}) => {
  const { t } = useI18n();

  const secondaryTools = [
    {
      id: 'repertoire',
      title: t('home.repertoireTitle'),
      description: t('home.repertoireDesc'),
      cta: t('home.repertoireCta'),
      icon: <BookOpen size={20} strokeWidth={1.7} aria-hidden="true" />,
      onClick: onOpenRepertoire,
    },
    {
      id: 'import',
      title: t('home.importTitle'),
      description: t('home.importDesc'),
      cta: t('home.importCta'),
      icon: <FolderOpen size={20} strokeWidth={1.7} aria-hidden="true" />,
      onClick: onImportGame,
    },
    {
      id: 'puzzles',
      title: t('home.puzzlesTitle'),
      description: t('home.puzzlesDesc'),
      cta: t('home.puzzlesCta'),
      icon: <Puzzle size={20} strokeWidth={1.7} aria-hidden="true" />,
      onClick: onOpenPuzzles,
    },
  ];

  return (
    <div className="home-launcher-scroll">
      <div className="home-launcher-container">
        {/* Asymmetric Split Hero with Live 9x9 Shogi Focal Point */}
        <section className="home-hero-band" aria-label="Shogi Studio Overview">
          <div className="home-hero-copy">
            <div className="home-hero-heading-row">
              <img
                src="/shogi-logo.png?v=3"
                alt="Shogi Studio Emblem"
                className="home-logo-img"
              />
              <h1 className="home-title">Shogi Studio</h1>
            </div>
            <p className="home-subtitle">{t('home.subtitle')}</p>

            <div className="home-hero-actions">
              <button
                type="button"
                className="hero-primary-btn"
                onClick={onPlayGame}
              >
                <ShogiKomaIcon size={17} strokeWidth={1.8} />
                <span>{t('home.playCta')}</span>
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hero-secondary-btn"
                onClick={onOpenAnalysis}
              >
                <Cpu size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>{t('home.analysisCta')}</span>
              </button>
            </div>

            <div className="home-spec-strip">
              <span className="spec-item">
                <span className="status-dot online" aria-hidden="true" />
                <span>YaneuraOu + Suisho5</span>
              </span>
              <span className="spec-divider" aria-hidden="true" />
              <span className="spec-item mono">Rust / WASM</span>
              <span className="spec-divider" aria-hidden="true" />
              <span className="spec-item mono">SFEN · USI · MultiPV 3</span>
            </div>
          </div>

          <div className="home-hero-visual">
            <HeroBoardPreview onOpenAnalysis={onOpenAnalysis} />
          </div>
        </section>

        {/* Asymmetric Studio Features — Primary Focal Pair + 3 Utility Tools */}
        <section className="studio-features-section" aria-label="Workspace Modules">
          <div className="featured-bento-row">
            <button
              type="button"
              className="feature-hero-card is-primary"
              onClick={onPlayGame}
            >
              <div className="feature-card-top">
                <span className="feature-icon-well is-gold">
                  <ShogiKomaIcon size={24} strokeWidth={1.6} />
                </span>
                <span className="bot-status-pill online">2800 · {t('play.online')}</span>
              </div>
              <div className="feature-card-content">
                <h2 className="feature-card-heading">{t('home.playTitle')}</h2>
                <p className="feature-card-text">{t('home.playDesc')}</p>
              </div>
              <div className="feature-card-footer">
                <span className="feature-action-label">{t('home.playCta')}</span>
                <ArrowUpRight size={16} className="card-arrow" aria-hidden="true" />
              </div>
            </button>

            <button
              type="button"
              className="feature-hero-card"
              onClick={onOpenAnalysis}
            >
              <div className="feature-card-top">
                <span className="feature-icon-well">
                  <Cpu size={22} strokeWidth={1.65} aria-hidden="true" />
                </span>
                <span className="mono-pill">MultiPV 3</span>
              </div>
              <div className="feature-card-content">
                <h2 className="feature-card-heading">{t('home.analysisTitle')}</h2>
                <p className="feature-card-text">{t('home.analysisDesc')}</p>
              </div>
              <div className="feature-card-footer">
                <span className="feature-action-label">{t('home.analysisCta')}</span>
                <ArrowUpRight size={16} className="card-arrow" aria-hidden="true" />
              </div>
            </button>
          </div>

          <div className="utility-tools-grid">
            {secondaryTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className="utility-tool-card"
                onClick={tool.onClick}
              >
                <div className="utility-tool-head">
                  <span className="feature-icon-well is-sm">{tool.icon}</span>
                  <ArrowUpRight size={15} className="card-arrow" aria-hidden="true" />
                </div>
                <div className="utility-tool-body">
                  <h3 className="utility-tool-title">{tool.title}</h3>
                  <p className="utility-tool-desc">{tool.description}</p>
                </div>
                <span className="utility-tool-cta">{tool.cta}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Matches Ledger */}
        <section className="recent-files-panel" aria-label={t('home.recentFiles')}>
          <div className="recent-header">
            <div className="recent-title-wrap">
              <Clock size={15} className="muted-icon" aria-hidden="true" />
              <h3 className="recent-title">{t('home.recentFiles')}</h3>
              <span className="recent-count">{recentGames.length}</span>
            </div>
            <div className="recent-actions">
              <button
                type="button"
                className="ghost-btn-sm"
                onClick={onImportGame}
              >
                <FilePlus2 size={13} aria-hidden="true" />
                <span>{t('home.importKifu')}</span>
              </button>
              {recentGames.length > 0 && (
                <button
                  type="button"
                  className="ghost-btn-sm"
                  onClick={onClearRecentGames}
                >
                  <Trash2 size={13} aria-hidden="true" />
                  <span>{t('home.clear')}</span>
                </button>
              )}
            </div>
          </div>

          {recentGames.length === 0 ? (
            <div className="recent-empty">{t('home.recentEmpty')}</div>
          ) : (
            <div className="recent-table">
              {recentGames.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className="recent-row"
                  onClick={() => onOpenRecentGame(g)}
                >
                  <div className="recent-row-main">
                    <span className="recent-game-title">{g.title}</span>
                    <span className="recent-players">
                      ▲ {g.senteName} ({g.senteElo}) vs △ {g.goteName} ({g.goteElo})
                    </span>
                  </div>
                  <div className="recent-row-meta">
                    <span className="mono-pill">{g.movesUsi.length} ply</span>
                    <span className="mono-pill">{g.timeControl}</span>
                    <span className="recent-date">{g.dateLabel}</span>
                    <span
                      className={`result-badge ${
                        g.result === '1-0'
                          ? 'win'
                          : g.result === '0-1'
                            ? 'loss'
                            : 'draw'
                      }`}
                    >
                      {g.result}
                    </span>
                    <ChevronRight size={15} className="row-chevron" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

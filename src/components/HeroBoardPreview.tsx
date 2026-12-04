import React, { useMemo } from 'react';
import { parseSfen } from '../engine/sfen';
import { ShogiPieceSvg } from './ShogiPieceSvg';

interface HeroBoardPreviewProps {
  onOpenAnalysis?: () => void;
  compact?: boolean;
}

// Authentic opening formation after 1.▲7六歩 2.△3四歩 3.▲2六歩 (classic Static Rook opening)
const SHOWCASE_SFEN =
  'lnsgkgsnl/1r5b1/pppppp1pp/6p2/9/2P4P1/PP1PPPP1P/1B5R1/LNSGKGSNL b - 4';

const FILES = ['9', '8', '7', '6', '5', '4', '3', '2', '1'];
const RANKS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];

export const HeroBoardPreview: React.FC<HeroBoardPreviewProps> = ({
  onOpenAnalysis,
  compact = false,
}) => {
  const pos = useMemo(() => parseSfen(SHOWCASE_SFEN), []);
  const interactive = Boolean(onOpenAnalysis);

  const boardContent = (
    <div className={`hero-board-plate ${compact ? 'is-compact' : ''}`}>
      <div className="hero-board-eval-rail" aria-hidden="true">
        <div className="hero-eval-gote" style={{ height: '44%' }} />
        <div className="hero-eval-sente" style={{ height: '56%' }} />
        <span className="hero-eval-tick" />
      </div>

      <div className="hero-board-wood">
        <div className="hero-board-files" aria-hidden="true">
          {FILES.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>

        <div className="hero-board-row-wrap">
          <div className="hero-mini-grid">
            <span className="hero-hoshi hoshi-tl" aria-hidden="true" />
            <span className="hero-hoshi hoshi-tr" aria-hidden="true" />
            <span className="hero-hoshi hoshi-bl" aria-hidden="true" />
            <span className="hero-hoshi hoshi-br" aria-hidden="true" />

            {pos.board.map((row, r) =>
              row.map((cell, c) => {
                const isZone = r <= 2 || r >= 6;
                const isLastMove = (r === 6 && c === 7) || (r === 5 && c === 7);
                const isHintTarget = r === 4 && c === 7;
                return (
                  <div
                    key={`${r}-${c}`}
                    className={`hero-mini-cell ${isZone ? 'is-zone' : ''} ${
                      isLastMove ? 'is-last' : ''
                    } ${isHintTarget ? 'is-target' : ''}`}
                  >
                    {cell && (
                      <ShogiPieceSvg
                        type={cell.type}
                        side={cell.side}
                        size="mini"
                      />
                    )}
                  </div>
                );
              }),
            )}
          </div>

          <div className="hero-board-ranks" aria-hidden="true">
            {RANKS.map((rk) => (
              <span key={rk}>{rk}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (interactive) {
    return (
      <button
        type="button"
        className="hero-board-trigger"
        onClick={onOpenAnalysis}
        aria-label="Open Analysis Board from starting formation"
      >
        {boardContent}
      </button>
    );
  }

  return <div className="hero-board-static">{boardContent}</div>;
};

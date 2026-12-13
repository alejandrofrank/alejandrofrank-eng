import type { PortfolioView } from '../appearance';
import { personalStyles } from '../personal-styles';
import { gradientMarkup } from '../gradient';

export function readingAppearance(view: PortfolioView) {
  return {
    bodyClass: view === 'original' ? 'personal portfolio-reading' : 'portfolio-reading',
    color: { original: '#192822', tech: '#10151c', arcade: '#11121b' }[view],
    background: view === 'original' ? gradientMarkup : '',
    styles: (view === 'original' ? personalStyles : '') + readingThemeStyles,
  };
}

// A case study or game is content, not an implicit appearance switch.
const readingThemeStyles = `
@media screen {
  body.portfolio-reading[data-view=tech] {
    --bg:#10151c; --surface:#171f29; --line:#354352;
    --fg:#e6edf3; --muted:#b4c1d0; --accent:#8cbcff;
  }
  body.portfolio-reading[data-view=arcade] {
    --bg:#11121b; --surface:#1a1c28; --line:#363749;
    --fg:#f1edde; --muted:#b1afbf; --accent:#c5a2f6;
  }
  body.portfolio-reading[data-view=original] { --surface:rgba(15,22,20,.78); }
  body.portfolio-reading[data-view=original] main { padding:24px 28px 34px; border:1px solid rgba(255,246,232,.14); border-radius:20px; background:rgba(15,22,20,.82); -webkit-backdrop-filter:blur(20px) saturate(120%); backdrop-filter:blur(20px) saturate(120%); box-shadow:inset 0 1px 0 rgba(255,248,236,.08),0 24px 64px rgba(6,12,10,.36); }
  body.portfolio-reading[data-view=original] .site-footer { border-top-color:rgba(255,246,232,.16); color:rgba(245,238,224,.82); }
  @media (max-width:600px) { body.portfolio-reading[data-view=original] main { padding:18px 16px 26px; border-radius:16px; } }
  .portfolio-reading .site-wrap { position:relative; z-index:1; }
  .portfolio-reading[data-view=arcade] :is(.case-head h1,.intro h1) { font-family:var(--mono); }
}
`;

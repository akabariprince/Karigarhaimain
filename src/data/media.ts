import aboutTeamSm from '../assets/images/about-team-480.webp';
import aboutTeamImg from '../assets/images/about-team.webp';
import catGardenerSm from '../assets/images/cat-gardener-480.webp';
import catGardenerImg from '../assets/images/cat-gardener.webp';
import catPainterSm from '../assets/images/cat-painter-480.webp';
import catPainterImg from '../assets/images/cat-painter.webp';
import heroAcImg from '../assets/images/hero-ac.jpg';
import heroCarpenterImg from '../assets/images/hero-carpenter.jpg';
import heroCleanerSm from '../assets/images/hero-cleaner-480.webp';
import heroCleanerImg from '../assets/images/hero-cleaner.webp';
import heroElectricianSm from '../assets/images/hero-electrician-480.webp';
import heroElectricianImg from '../assets/images/hero-electrician.webp';
import heroPlumberSm from '../assets/images/hero-plumber-480.webp';
import heroPlumberImg from '../assets/images/hero-plumber.webp';

export const siteMedia = {
  plumber: heroPlumberImg,
  electrician: heroElectricianImg,
  cleaner: heroCleanerImg,
  ac: heroAcImg,
  carpenter: heroCarpenterImg,
  painter: catPainterImg,
  gardener: catGardenerImg,
  team: aboutTeamImg,
};

type MediaMeta = { small: string; width: number; height: number };

/** Intrinsic size and 480px variant for each local photo, keyed by its full-size URL. */
export const mediaMeta: Record<string, MediaMeta | undefined> = {
  [heroPlumberImg]: { small: heroPlumberSm, width: 864, height: 1152 },
  [heroElectricianImg]: { small: heroElectricianSm, width: 864, height: 1152 },
  [heroCleanerImg]: { small: heroCleanerSm, width: 864, height: 1152 },
  [catPainterImg]: { small: catPainterSm, width: 1152, height: 864 },
  [catGardenerImg]: { small: catGardenerSm, width: 1024, height: 1024 },
  [aboutTeamImg]: { small: aboutTeamSm, width: 1248, height: 832 },
};

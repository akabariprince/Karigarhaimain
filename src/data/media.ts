import aboutTeamSm from '../assets/images/about-team-480.webp';
import aboutTeamImg from '../assets/images/about-team.webp';
import catGardenerSm from '../assets/images/cat-gardener-480.webp';
import catGardenerImg from '../assets/images/cat-gardener.webp';
import flowStep1Img from '../assets/images/flow-step-1.jpg';
import flowStep2Img from '../assets/images/flow-step-2.jpg';
import flowStep3Img from '../assets/images/flow-step-3.jpg';
import flowStep4Img from '../assets/images/flow-step-4.jpg';
import flowStep5Img from '../assets/images/flow-step-5.jpg';
import flowStep6Img from '../assets/images/flow-step-6.jpg';
import catPainterSm from '../assets/images/cat-painter-480.webp';
import catPainterImg from '../assets/images/cat-painter.webp';
import heroAcImg from '../assets/images/hero-ac.jpg';
import heroCarpenterImg from '../assets/images/hero-carpenter.jpg';
import heroCleanerImg from '../assets/images/hero-cleaner-new.jpg';
import heroElectricianImg from '../assets/images/hero-electrician-new.jpg';
import heroPainterImg from '../assets/images/hero-painter-new.jpg';
import heroPlumberImg from '../assets/images/hero-plumber-new.jpg';

export const siteMedia = {
  plumber: heroPlumberImg,
  electrician: heroElectricianImg,
  cleaner: heroCleanerImg,
  ac: heroAcImg,
  carpenter: heroCarpenterImg,
  painter: heroPainterImg,
  gardener: catGardenerImg,
  team: aboutTeamImg,
  flowStep1: flowStep1Img,
  flowStep2: flowStep2Img,
  flowStep3: flowStep3Img,
  flowStep4: flowStep4Img,
  flowStep5: flowStep5Img,
  flowStep6: flowStep6Img,
};

type MediaMeta = { small: string; width: number; height: number };

/** Intrinsic size and 480px variant for each local photo, keyed by its full-size URL. */
export const mediaMeta: Record<string, MediaMeta | undefined> = {
  [catGardenerImg]: { small: catGardenerSm, width: 1024, height: 1024 },
  [aboutTeamImg]: { small: aboutTeamSm, width: 1248, height: 832 },
};

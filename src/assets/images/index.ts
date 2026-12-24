import aboutImg from "./About.jpg";
import banklyticsImg from "./Banklytics.png";
import homeImg from "./Home.jpg";
import logoDarkImg from "./RBW.png";
import logoLightImg from "./RBG.png";
import studyEasyImg from "./Study.png";
import waterStatusImg from "./Water.png";

export const IMAGES = {
  hero: homeImg,
  about: aboutImg,
  logoLight: logoLightImg,
  logoDark: logoDarkImg,
  projects: {
    studyeasy: studyEasyImg,
    banklytics: banklyticsImg,
    waterStatus: waterStatusImg,
  },
} as const;

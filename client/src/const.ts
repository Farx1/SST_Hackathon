export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "Single Source of Truth";

export const APP_LOGO = "https://placehold.co/128x128/2196F3/FFFFFF?text=REQ";

export const TEAM_NAME = "Équipe 82 - Problème 8";
export const HACKATHON_DURATION = "3 jours";
export const PROJECT_CONTEXT = "Architecture d'entreprise / Démarche consultant";
export const TEAM_LEADER = "GILLES Julien";

export const TEAM_MEMBERS = [
  { name: "GILLES Julien", email: "julien.gilles@edu.devinci.fr", role: "Chef d'équipe", program: "IF E 8" },
  { name: "MAMLOUK Mehdi", email: "mehdi.mamlouk@edu.devinci.fr", role: "Membre", program: "DIA E 8" },
  { name: "SEIDLITZ Léonard", email: "leonard.seidlitz@edu.devinci.fr", role: "Membre", program: "DIA E 8" },
  { name: "SAYAD-BARTH Jules", email: "jules.sayad-barth@edu.devinci.fr", role: "Membre", program: "DIA E 8" },
  { name: "TOUCHEBOEUF Virgil", email: "virgil.toucheboeuf@edu.devinci.fr", role: "Membre", program: "MDS E 8" },
  { name: "ROUMILHAC Clément", email: "clement.roumilhac@edu.devinci.fr", role: "Membre", program: "OCC E 8" },
  { name: "MAAREK Aron", email: "aron.maarek@edu.devinci.fr", role: "Membre", program: "OCC E 8" },
  { name: "PATEL Man Vijaybhai", email: "man-vijaybhai.patel@edu.devinci.fr", role: "Membre", program: "DIA E 8" },
];

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};

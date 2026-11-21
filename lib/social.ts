// Strol's social profiles (added 2026-11-13). Shown as links in the footer on every page.
// Those with `sameAs: true` are also listed in the homepage's LocalBusiness structured
// data, which tells Google these profiles belong to the business. Use clean links (no
// tracking codes). The Google link is the profile's "Share" short link: it opens a Google
// search showing the Business Profile, so it suits visitors but isn't a profile page, and
// Google already knows its own profile, so it's left out of sameAs.
// `footer: false` hides a profile's footer icon but keeps it in sameAs (owner request
// 2026-11-20: only Instagram, Facebook and TikTok show in the footer).
export const socialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/strolpetservices/", icon: "instagram", sameAs: true, footer: true },
  { name: "Facebook", url: "https://www.facebook.com/strolpetservices", icon: "facebook", sameAs: true, footer: true },
  { name: "TikTok", url: "https://www.tiktok.com/@strolpetservices", icon: "tiktok", sameAs: true, footer: true },
  { name: "Nextdoor", url: "https://nextdoor.com/page/strol-pet-services-seattle-wa", icon: "nextdoor", sameAs: true, footer: false },
  // Yelp added 2026-11-13. Uses the business ID form of the public page (yelp.com/biz/<id>),
  // which Yelp redirects to the named page; swap in the named URL if the owner shares it.
  { name: "Yelp", url: "https://www.yelp.com/biz/_wmUShRbZJGt-Y50rMWN5Q", icon: "yelp", sameAs: true, footer: false },
  // LinkedIn added 2026-11-16: the owner's personal profile, so it's left out of sameAs
  // (sameAs is for profiles that belong to the business itself).
  { name: "LinkedIn", url: "https://www.linkedin.com/in/seanellisonmorales/", icon: "linkedin", sameAs: false, footer: false },
  { name: "Google", url: "https://share.google/3ufcP8hVedraf8fMu", icon: "google", sameAs: false, footer: false },
] as const;

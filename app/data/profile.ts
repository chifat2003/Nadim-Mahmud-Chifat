export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  fullName: string;
  designation: string;
  tagline?: string;
  photoSrc?: string;
  resumeSrc?: string;
  socialLinks: SocialLink[];
}

export const profile: Profile = {
  fullName: "Nadim Mahmud Chifat",
  designation: "Fullstack Developer",
  photoSrc: "/profilepicture.png",
  // Resume PDF not provided yet — button stays present but inert.
  socialLinks: [
    { label: "GitHub", url: "https://github.com/chifat2003" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/nadim-mahmud-chifat/",
    },
    { label: "Facebook", url: "https://www.facebook.com/nmchifat2003" },
  ],
};

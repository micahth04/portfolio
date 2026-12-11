import profile from './data/profile.json';

export const site = {
  ...profile,
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
};

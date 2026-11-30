// Current build = the year.month the site was built, e.g. "26.11" or "27.01". Shown on both pages.
const now = new Date();
export const build = `${String(now.getFullYear()).slice(2)}.${String(now.getMonth() + 1).padStart(2, "0")}`;

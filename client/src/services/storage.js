// Storage can be unavailable in private browsing; keep the shop working without it.
export const readJson = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const writeJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // private mode: state lasts for this visit
  }
};

export const readFlag = (key) => {
  try {
    return Boolean(localStorage.getItem(key) || sessionStorage.getItem(key));
  } catch {
    return false;
  }
};

export const setFlag = (key, where = "session") => {
  try {
    (where === "never" ? localStorage : sessionStorage).setItem(key, "1");
  } catch {
    // private mode: it may show again
  }
};

export const clearFlags = (keys) => {
  try {
    for (const key of keys) {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
  } catch {
    // ignore
  }
};

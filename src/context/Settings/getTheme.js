const getTheme = (theme) => {
  if (theme === "System") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  return theme === "Dark" ? "dark" : "light";
};

export default getTheme;
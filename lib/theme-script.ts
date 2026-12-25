/**
 * Runs in <head> before first paint, so dark-mode visitors never see a light flash.
 * The stored value is JSON because lib/local-storage writes it that way.
 */
export const themeScript = `try{var t=JSON.parse(localStorage.getItem("theme"));if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

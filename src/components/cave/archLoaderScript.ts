/** Runs before paint: returning visitors (this session) and reduced motion never see the loader. */
export const LOADER_KEY = "twasm-entered";
export const archLoaderScript = `try{if(sessionStorage.getItem("${LOADER_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("no-loader")}catch(e){}`;

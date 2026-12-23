import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { I18nProvider } from "./i18n";
import { EnquiryProvider } from "./state/enquiryList";

// If part of the site fails to load (for example a page left open during an update), reload once to get the new version.
window.addEventListener('vite:preloadError', () => {
  try {
    const last = Number(sessionStorage.getItem('tvs-reloaded') || 0)
    if (Date.now() - last < 30_000) return
    sessionStorage.setItem('tvs-reloaded', String(Date.now()))
  } catch { return }
  location.reload()
})

const root = createRoot(document.getElementById("root")!);

// Kill switch: build with VITE_SITE_SUSPENDED=true and visitors only ever see the "suspended" page.
if (import.meta.env.VITE_SITE_SUSPENDED === "true") {
  import("./Suspended").then(({ default: Suspended }) =>
    root.render(
      <StrictMode>
        <Suspended />
      </StrictMode>,
    ),
  );
} else {
  root.render(
    <StrictMode>
      <I18nProvider>
        <EnquiryProvider>
          <App />
        </EnquiryProvider>
      </I18nProvider>
    </StrictMode>,
  );
}

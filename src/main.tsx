import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { I18nProvider } from "./i18n";
import { EnquiryProvider } from "./state/enquiryList";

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

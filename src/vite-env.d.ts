/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set to "true" to replace the whole site with the "service suspended" page. */
  readonly VITE_SITE_SUSPENDED?: string
  /** Optional contact line shown on the suspended page (an email or a phone number). */
  readonly VITE_ADMIN_CONTACT?: string
}

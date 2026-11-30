interface ImportMetaEnv {
  /** PostHog project API key (phc_...). Analytics are off when unset. */
  readonly PUBLIC_POSTHOG_KEY?: string;
  /** PostHog ingest host; defaults to the US cloud. EU: https://eu.i.posthog.com */
  readonly PUBLIC_POSTHOG_HOST?: string;
}

// Injected at build time from package.json (see tsup.config.ts), so the CLI version cannot drift.
declare const __ASTREUS_CLI_VERSION__: string;

export const VERSION: string = __ASTREUS_CLI_VERSION__;

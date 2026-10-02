"use strict";

export const DEFAULT_YES = false;
export const DEFAULT_HELP = false;
export const DEFAULT_DELAY = 10000;
export const DEFAULT_VERSION = false;
export const DEFAULT_DRY_RUN = false;
export const DEFAULT_QUIETLY = false;
export const DEFAULT_ATTEMPTS = 300;
export const DEFAULT_DIRECTORY_NAME = ".";
export const DEFAULT_GIT_SHELL_COMMANDS = "git add .; git commit -m \"Propagated.\"; git push";
export const DEFAULT_POLL_SHELL_COMMANDS = "npm view ${specifier} version";
export const DEFAULT_BUILD_SHELL_COMMANDS = "npm run build";
export const DEFAULT_INSTALL_SHELL_COMMANDS = "npm install";
export const DEFAULT_PUBLISH_SHELL_COMMANDS = "npm publish";

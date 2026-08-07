// Type declarations for xterm addons used by the project.
// These are minimal 'any' declarations to avoid TypeScript errors
// before the actual packages are installed. They can be replaced
// with proper types if desired.

declare module 'xterm-addon-fit' {
  export class FitAddon {
    fit(): void;
    activate?(terminal?: unknown): void;
    dispose?(): void;
  }
  export default FitAddon;
}

declare module 'xterm-addon-web-links' {
  export class WebLinksAddon {
    constructor();
    activate?(terminal?: unknown): void;
    dispose?(): void;
  }
  export default WebLinksAddon;
}

declare module 'xterm-addon-search' {
  export class SearchAddon {
    constructor();
    activate?(terminal?: unknown): void;
    dispose?(): void;
  }
  export default SearchAddon;
}

declare module 'xterm-addon-webgl' {
  const _default: unknown;
  export const WebglAddon: unknown;
  export const WebGLAddon: unknown;
  export default _default;
}

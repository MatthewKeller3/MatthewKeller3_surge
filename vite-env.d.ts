/// <reference types="vite/client" />

declare module '*.pdf' {
  const src: string;
  export default src;
}

declare module '*.pdf?inline' {
  const src: string;
  export default src;
}

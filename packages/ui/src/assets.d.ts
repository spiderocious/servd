/** Static assets imported by components (served by the app's Vite as files, not inlined into JS). */
declare module '*.svg?url' {
  const src: string
  export default src
}

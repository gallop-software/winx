import localFont from 'next/font/local'

export const accentFont = localFont({
  src: [
    {
      path: '../../_fonts/augustscript/augustscript.woff2',
      weight: '400',
      style: 'normal',
    },
  ],
  // Only the files a page draws with are fetched. Preloading sends every one
  // listed here to every visitor before the page's own pictures.
  preload: false,
})

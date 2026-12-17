import localFont from 'next/font/local'

export const heading3Font = localFont({
  src: [
    { path: '../../_fonts/inter/Inter_18pt-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-ThinItalic.woff2', weight: '100', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-ExtraLightItalic.woff2', weight: '200', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-LightItalic.woff2', weight: '300', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-SemiBoldItalic.woff2', weight: '600', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-BoldItalic.woff2', weight: '700', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-ExtraBoldItalic.woff2', weight: '800', style: 'italic' },
    { path: '../../_fonts/inter/Inter_18pt-Black.woff2', weight: '900', style: 'normal' },
    { path: '../../_fonts/inter/Inter_18pt-BlackItalic.woff2', weight: '900', style: 'italic' },
  ],
  display: 'swap',
  // Only the files a page draws with are fetched. Preloading sends every one
  // listed here to every visitor before the page's own pictures.
  preload: false,
})

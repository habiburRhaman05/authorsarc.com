import '@/styles/globals.css'
import { draftMode } from 'next/headers'
import { SettingsProvider } from '@/content/ContentProvider'
import { getSettings, pageMetadata } from '@/content/server'
import AppToaster from '@/components/layout/AppToaster'
import MetaPixel from '@/components/layout/MetaPixel'
import PreviewBar from '@/components/layout/PreviewBar'
import ScrollToTop from '@/components/layout/ScrollToTop'

export async function generateMetadata() {
  const { title, ...rest } = await pageMetadata('home')
  const icon = (await getSettings()).brand.icon.src || '/icon-coral.svg'
  return { ...rest, title: { default: title.absolute, template: '%s · AuthorsARC' }, icons: { icon: { url: icon, ...(icon.endsWith('.svg') ? { type: 'image/svg+xml' } : {}) }, ...(icon.endsWith('.svg') ? {} : { apple: icon }) } }
}

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF7F0' }

export default async function RootLayout({ children }) {
  const settings = await getSettings()
  const { isEnabled: isPreview } = await draftMode()
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css?family=Fraunces:400,400i,500,600,600i,700,700i,800%7CDM+Sans:400,500,600,700%7CInter:400,500,600&display=swap" rel="stylesheet" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">
        <SettingsProvider value={settings}>
          <ScrollToTop />
          {children}
          <AppToaster />
          {isPreview ? <PreviewBar /> : <MetaPixel />}
        </SettingsProvider>
      </body>
    </html>
  )
}

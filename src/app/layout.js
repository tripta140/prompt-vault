import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'PromptCipher — The Ultimate AI Prompt Library',
  description: 'Discover, unlock, and use high-quality AI image prompts. Browse our curated gallery of stunning AI-generated art and get the exact prompts to recreate them.',
  keywords: 'AI prompts, AI art, image generation, Midjourney, DALL-E, Stable Diffusion, prompt library',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Quicksand:wght@300..700&family=Cabin:wght@400..700&family=Amiko:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main style={{ paddingTop: '70px', minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

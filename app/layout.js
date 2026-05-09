import './globals.css';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display' });

export const metadata = {
  title: 'Melt In Cafe | Luxury Highway Cafe in Ramanagara',
  description: 'Melt In Cafe is the premium highway cafe destination on Bangalore–Mysore highway with luxury vibes, gourmet food, and unforgettable nights.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}

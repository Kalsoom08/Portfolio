import './globals.css';
import { ThemeProvider } from './context/ThemeContext';

export const metadata = {
  title: 'Kalsoom Yousafzai — Full-Stack Web Developer',
  description:
    'Full-Stack Web Developer & MERN Stack Specialist from Peshawar, Pakistan. 93+ GitHub repos, 1+ year professional experience, CGPA 3.82/4.0.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

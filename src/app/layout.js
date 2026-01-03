import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import LanguageProvider from "@/providers/LanguageProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <LanguageProvider>
          <Navigation />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}

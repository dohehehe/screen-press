import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import LanguageProvider from "@/providers/LanguageProvider";
import EmotionProvider from "@/providers/EmotionProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <EmotionProvider>
          <LanguageProvider>
            <Navigation />
            {children}
          </LanguageProvider>
        </EmotionProvider>
      </body>
    </html>
  );
}

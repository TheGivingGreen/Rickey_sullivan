import "@fontsource/anton/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "./style.css";
export const metadata = {
  title: "Rickey Sullivan | Golf Instruction",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

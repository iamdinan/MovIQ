import Header from "./Header";
import Footer from "./Footer";

/**
 * Layout — Shell that wraps every screen with the persistent Header and Footer.
 * The content area is flex-1 so the footer is always pushed to the bottom
 * even on short pages.
 *
 * @param {{ children: React.ReactNode, onHome: () => void }} props
 */
export default function Layout({ children, onHome }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header onHome={onHome} />
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer />
    </div>
  );
}

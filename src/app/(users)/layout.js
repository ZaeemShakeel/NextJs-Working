import Navigation from "@/components/Navigation";
import "../../app/globals.css";
import { Icons } from "react-toastify";

export const metadata = {
  title: { default: "e-commerce App", template: "%s | Page" },
  description: "This is e-commerce app",
  authors: [{ name: "Zaeem Shakeel", url: "http://zaeemshakeel.netlify.app/" }],
  keyword: ["Nextjs", "Reactjs", "fullstack"],
  icons: {
    icon: "/images/browser.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}

import "./global.css";
import "./header.css";
import "./index.css";
import "./footer.css";

export const metadata = {
  title: "Home Page",  
  icons:{
    icon:"/images/bag-shopping-solid.svg"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

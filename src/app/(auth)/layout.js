import "../../styles/globals.scss";

export const metadata = {
  title: "Login",
  description: "Bid App",
};

export default function AuthLayout({ children }) {
  return (
    <html lang="en">
      <body>      
        {children}      
      </body>
    </html>
  );
}

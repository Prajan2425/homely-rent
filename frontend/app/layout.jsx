import "./globals.css";
import StoreProvider from "@/redux/StoreProvider";

export const metadata = { title: "Homely", description: "Rooms, technicians and shifting in Nepal" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Red+Hat+Text:wght@600;700&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Spline+Sans+Mono:wght@500&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" />
      </head>
      <body><StoreProvider>{children}</StoreProvider></body>
    </html>
  );
}

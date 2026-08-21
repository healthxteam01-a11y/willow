export const metadata = {
  title: 'The Ritz Clinic',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}

export const metadata = {
  title: 'Discount Code Management',
  description: 'Manage and validate discount codes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

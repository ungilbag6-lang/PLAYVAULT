import './globals.css';

export const metadata = {
  title: '게임 컬렉션 · 무료 PC 게임',
  description:
    '무료로 즐길 수 있는 PC 게임을 장르·플랫폼·등급으로 골라보는 컬렉션.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

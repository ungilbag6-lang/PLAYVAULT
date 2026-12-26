import GameCollection from '@/components/GameCollection';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const games = await prisma.game.findMany({
    orderBy: { title: 'asc' },
    select: {
      id: true,
      title: true,
      genre: true,
      vibe: true,
      price: true,
      platform: true,
      year: true,
      tier: true,
      tags: true,
      url: true,
      note: true,
      koreanSupport: true,
    },
  });

  return <GameCollection games={games} />;
}

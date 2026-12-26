import { readFile } from 'node:fs/promises';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const games = JSON.parse(
  await readFile(new URL('../games.json', import.meta.url), 'utf8'),
);

for (const game of games) {
  const data = {
    title: game.title,
    genre: game.genre,
    vibe: game.vibe,
    price: game.price,
    platform: game.platform,
    year: game.year,
    tier: game.tier,
    tags: game.tags ?? [],
    url: game.url,
    note: game.note,
    koreanSupport: game.koreanSupport,
  };

  await prisma.game.upsert({
    where: { title: data.title },
    update: data,
    create: data,
  });
}

console.log(`[seed] ${games.length} games ready`);
await prisma.$disconnect();

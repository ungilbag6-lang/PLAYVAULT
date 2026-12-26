// Games 엔티티의 값을 화면에서 쓰는 분류로 바꾸는 헬퍼.
// 원본 데이터의 genre/vibe/tags 표기가 제각각이라(예: "디지털 전략 카드 게임")
// 필터 바의 9개 장르로 묶어 준다. 값 자체는 저장하지 않고 렌더링할 때 계산한다.

export const GENRE_FILTERS = [
  '전체',
  '슈터',
  'MOBA',
  'RPG',
  '액션',
  '카드',
  '시뮬레이션',
  '스포츠',
  '레이싱',
];

export const PLATFORM_FILTERS = ['전체', 'PC 전용', 'PC+모바일 크로스 플랫폼'];

export const TIER_FILTERS = ['전체', 'AAA', 'AA'];

export const SORT_OPTIONS = [
  { key: 'title', label: '제목순' },
  { key: 'year', label: '연도 최신순' },
  { key: 'tier', label: '등급순' },
];

// 필터 바 순서대로 검사한다. 먼저 걸린 장르가 카드에 대표 태그로 보인다.
const GENRE_RULES = [
  { genre: '슈터', keywords: ['fps', 'tps', '슈팅', '슈터', '배틀로얄'] },
  { genre: 'MOBA', keywords: ['moba'] },
  { genre: 'RPG', keywords: ['rpg', 'mmorpg', '핵앤슬래시'] },
  { genre: '액션', keywords: ['액션', '격투', '생존', '파티', '어드벤처', '샌드박스', '창작'] },
  { genre: '카드', keywords: ['카드'] },
  // 전략/RTS/오토배틀러는 별도 필터가 없어 시뮬레이션으로 묶는다.
  { genre: '시뮬레이션', keywords: ['시뮬레이션', '경영', '낚시', '생활', '자동차', '육성', 'rts', '오토배틀러'] },
  {
    genre: '스포츠',
    keywords: [
      '스포츠',
      '축구',
      '농구',
      '야구',
      '하키',
      '스케이트',
      '테니스',
      '탁구',
      '배드민턴',
      '피클볼',
      '스쿼시',
      '패들',
    ],
  },
  { genre: '레이싱', keywords: ['레이싱', '드리프트', '드라이빙', '주행'] },
];

export function categoriesOf(game) {
  const text = [game.genre, game.vibe, ...(game.tags ?? [])].join(' ').toLowerCase();
  const matched = GENRE_RULES.filter((rule) =>
    rule.keywords.some((keyword) => text.includes(keyword)),
  ).map((rule) => rule.genre);

  // 카드 게임은 "전략"이 들어가도 카드로만 분류한다.
  if (matched.includes('카드')) return ['카드'];
  return matched;
}

// 플랫폼 필터의 두 갈래 중 하나로 판정. 모바일이 확인되는 경우만 크로스 플랫폼.
export function isMobileCrossPlatform(game) {
  const text = `${game.platform} ${(game.tags ?? []).join(' ')}`.toLowerCase();
  return /모바일|android|ios/.test(text);
}

const TIER_RANK = { AAA: 0, AA: 1 };

export function sortGames(games, sortKey) {
  const byTitle = (a, b) => a.title.localeCompare(b.title, 'ko');

  return [...games].sort((a, b) => {
    if (sortKey === 'year') return b.year - a.year || byTitle(a, b);
    if (sortKey === 'tier') {
      return (TIER_RANK[a.tier] ?? 9) - (TIER_RANK[b.tier] ?? 9) || b.year - a.year || byTitle(a, b);
    }
    return byTitle(a, b);
  });
}

export function matchesSearch(game, query) {
  const haystack = [game.title, game.genre, game.vibe, game.platform, ...(game.tags ?? [])]
    .join(' ')
    .toLowerCase();
  return haystack.includes(query);
}

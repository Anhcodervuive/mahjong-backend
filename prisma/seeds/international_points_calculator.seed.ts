import { PrismaClient } from '@prisma/client';

const OBSOLETE_SECTION_KEYS = [
  'category_hand_structure',
  'category_winning_conditions',
  'multipliers',
  'category_flowers',
  'category_gongs',
  'category_special_hands',
  'category_winds_dragons',
];

// Create missing CMS content only so later admin content and SEO edits survive reseeding.
export async function seed_international_points_calculator(
  prisma: PrismaClient,
) {
  const page = await prisma.cmsPage.upsert({
    where: { slug: 'international-points-calculator' },
    update: {},
    create: {
      slug: 'international-points-calculator',
      title: 'International Mahjong Points Calculator',
      metaTitle: 'International Mahjong Points Calculator',
    },
  });

  const sections = [
    {
      key: 'hero',
      name: 'Hero Section',
      content: {
        badge: 'International Mahjong',
        title: 'Points Calculator',
        subtitle: 'Score with Confidence. Play with Precision.',
        desc: 'Calculate your International Mahjong score instantly using the multi-stage doubling system.',
        btnLabel: 'Start Scoring',
        backgroundImage: '/assets/playing-mahjong-table_1781599451923.jpg',
      },
    },
    {
      key: 'player_setup',
      name: 'Player Setup',
      content: {
        title: 'Player Setup',
        description: 'Select player type and seat wind',
        playerTypeLabel: 'Player Type',
        playerTypeAriaLabel: 'Player type',
        playerTypes: [
          { id: 'mahjong', label: 'Mahjong Player', default: true },
          { id: 'fishing', label: 'Fishing Player', default: false },
        ],
        seatWindLabel: 'Seat Wind',
        seatWindAriaLabel: 'Seat wind',
        seatWinds: [
          { id: 'East', label: 'East', default: true },
          { id: 'South', label: 'South', default: false },
          { id: 'West', label: 'West', default: false },
          { id: 'North', label: 'North', default: false },
        ],
      },
    },
    {
      key: 'category_mahjong',
      name: 'Scoring Category: Mahjong',
      content: {
        id: 'mahjong',
        name: 'Mahjong',
        items: [
          {
            id: 'international-mahjong-win',
            name: 'MAHJONG WIN',
            type: 'toggle',
            points: 20,
            default: false,
          },
        ],
      },
    },
    {
      key: 'category_bonus_points',
      name: 'Scoring Category: Bonus Points',
      content: {
        id: 'bonus-points',
        name: 'Bonus Points',
        color: '#D4A24C',
        items: [
          {
            id: 'all-flowers-seasons',
            name: 'ALL FLOWERS & SEASONS',
            type: 'toggle',
            points: 2,
            default: false,
          },
          {
            id: 'pair-dragons',
            name: 'ANY PAIR OF DRAGONS',
            type: 'toggle',
            points: 4,
            default: false,
          },
          {
            id: 'pair-owner-winds',
            name: 'ANY PAIR OF OWNER WINDS',
            type: 'toggle',
            points: 4,
            default: false,
          },
          {
            id: 'pair-round-wind',
            name: 'PAIR OF WIND OF THE ROUND',
            type: 'toggle',
            points: 8,
            default: false,
          },
          {
            id: 'kong-exposed-minor',
            name: '1 KONG - EXPOSED MINOR TILES (2-8)',
            type: 'toggle',
            points: 8,
            default: false,
          },
          {
            id: 'kong-concealed-minor',
            name: '1 KONG - CONCEALED MINOR TILES (2-8)',
            type: 'toggle',
            points: 16,
            default: false,
          },
          {
            id: 'kong-exposed-major',
            name: '1 KONG - EXPOSED MAJOR TILES (HONOURS, 1 & 9)',
            type: 'toggle',
            points: 16,
            default: false,
          },
          {
            id: 'kong-concealed-major',
            name: '1 KONG - CONCEALED MAJOR TILES (HONOURS)',
            type: 'toggle',
            points: 32,
            default: false,
          },
          {
            id: 'pung-exposed-minor',
            name: '1 PUNG - EXPOSED MINOR TILES (2-8)',
            type: 'toggle',
            points: 2,
            default: false,
          },
          {
            id: 'pung-concealed-minor',
            name: '1 PUNG - CONCEALED MINOR TILES (2-8)',
            type: 'toggle',
            points: 4,
            default: false,
          },
          {
            id: 'pung-exposed-major',
            name: '1 PUNG - EXPOSED MAJOR TILES (HONOURS, 1 & 9)',
            type: 'toggle',
            points: 4,
            default: false,
          },
          {
            id: 'pung-concealed-major',
            name: '1 PUNG - CONCEALED MAJOR TILES (HONOURS)',
            type: 'toggle',
            points: 8,
            default: false,
          },
        ],
      },
    },
    {
      key: 'hand_types',
      name: 'Hand Types',
      content: {
        title: 'Hand Type',
        description: 'Optional. Select one or more hand types.',
        ariaLabel: 'Hand types',
        doubleLabel: 'Double',
        doublesLabel: 'Doubles',
        items: [
          {
            id: 'pure',
            label: 'Pure Hand',
            mahjongDoubles: 3,
            fishingDoubles: 2,
            default: false,
          },
          {
            id: 'royal',
            label: 'Royal Honour Hand',
            mahjongDoubles: 3,
            fishingDoubles: 2,
            default: false,
          },
          {
            id: 'all-honour',
            label: 'All Honour Hand',
            mahjongDoubles: 3,
            fishingDoubles: 2,
            default: false,
          },
          {
            id: 'clean',
            label: 'Clean Hand',
            mahjongDoubles: 2,
            fishingDoubles: 1,
            default: false,
          },
        ],
      },
    },
    {
      key: 'additional_doubles',
      name: 'Additional Doubles',
      content: {
        title: 'Additional Doubles',
        description: 'Each selected item gives +1 Double',
        doubleLabel: 'Double',
        doublesLabel: 'Doubles',
        items: [
          {
            id: 'own-flower',
            label: 'Own Flower / Season',
            doubles: 1,
            default: false,
          },
          {
            id: 'flower-round',
            label: 'Flower of Round',
            doubles: 1,
            default: false,
          },
          {
            id: 'personal-wind',
            label: 'Personal Wind Pung/Kong',
            doubles: 1,
            default: false,
          },
          {
            id: 'wind-round',
            label: 'Wind of Round Pung/Kong',
            doubles: 1,
            default: false,
          },
          {
            id: 'dragon-pung',
            label: 'Dragon Pung/Kong',
            doubles: 1,
            default: false,
          },
          {
            id: 'three-concealed',
            label: 'Three Concealed Pungs/Kongs',
            doubles: 1,
            default: false,
          },
        ],
      },
    },
    {
      key: 'loser',
      name: 'Loser Points',
      content: {
        id: 'loser-points',
        name: 'Loser Points to Pay',
        description: "Enter the loser's points. The amount is always deducted.",
        items: [
          {
            id: 'international-loser-points',
            name: 'LOSER POINTS',
            type: 'negative-input',
            default: 0,
          },
        ],
      },
    },
    {
      key: 'score_summary',
      name: 'Score Summary',
      content: {
        title: 'Score Summary',
        subtitle: 'Live calculation',
        playerLabel: 'Player',
        seatWindLabel: 'Seat Wind',
        bonusPointsLabel: 'Bonus Points',
        totalDoublesLabel: 'Total Doubles',
        loserPointsLabel: 'Loser Points',
        eastLoserPointsLabel: 'Loser Points (East x2)',
        scoredPointsLabel: 'Scored Points',
        doublesCalculatedPointsLabel: 'Doubles Calculated Points',
        roundedScoreLabel: 'Rounded Score',
        pointsSuffix: 'Points',
        shareLabel: 'Share Score',
        shareTitle: 'My Mahjong Score',
        shareTemplate: 'I scored {score} points in International Mahjong!',
        resetLabel: 'Reset Calculator',
        mobileResetLabel: 'Reset',
      },
    },
    {
      key: 'rules',
      name: 'Calculator Rules and Actions',
      content: {
        minimumMahjongDoubles: 3,
        roundingIncrement: 100,
        eastMultiplier: 2,
        eastWindId: 'East',
        mahjongPlayerId: 'mahjong',
        fishingPlayerId: 'fishing',
        fishingMahjongMessage:
          'Mahjong points are only available to Mahjong Players.',
        minimumDoublesMessage: 'Requires at least {minimum} total doubles.',
        expandAllLabel: 'Expand All',
        collapseAllLabel: 'Collapse All',
        newGameLabel: 'New Game',
      },
    },
  ];

  for (const [order, section] of sections.entries()) {
    await prisma.cmsSection.upsert({
      where: { pageId_key: { pageId: page.id, key: section.key } },
      update: {},
      create: { pageId: page.id, order, ...section },
    });
  }

  // Intentional one-time replacement: remove only sections created by the old,
  // ignored calculator seed. The page scope and allowlist preserve all other CMS data.
  await prisma.cmsSection.deleteMany({
    where: {
      pageId: page.id,
      key: { in: OBSOLETE_SECTION_KEYS },
    },
  });
}

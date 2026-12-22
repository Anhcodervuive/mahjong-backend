import { PrismaClient } from '@prisma/client';
import { seed_international_points_calculator } from '../../prisma/seeds/international_points_calculator.seed';

describe('International points calculator CMS seed', () => {
  const pages = new Map<string, any>();
  const sections = new Map<string, any>();
  let nextId = 1;

  const prisma = {
    cmsPage: {
      upsert: jest.fn(async ({ where, create }: any) => {
        if (!pages.has(where.slug))
          pages.set(where.slug, { id: nextId++, ...create });
        return pages.get(where.slug);
      }),
    },
    cmsSection: {
      upsert: jest.fn(async ({ where, create }: any) => {
        const mapKey = `${where.pageId_key.pageId}:${where.pageId_key.key}`;
        if (!sections.has(mapKey))
          sections.set(mapKey, { id: nextId++, ...create });
        return sections.get(mapKey);
      }),
      deleteMany: jest.fn(async ({ where }: any) => {
        let count = 0;
        for (const [mapKey, section] of sections) {
          if (
            section.pageId === where.pageId &&
            where.key.in.includes(section.key)
          ) {
            sections.delete(mapKey);
            count++;
          }
        }
        return { count };
      }),
    },
  };

  const pageSections = () =>
    [...sections.values()]
      .filter(
        (section) =>
          section.pageId === pages.get('international-points-calculator').id,
      )
      .sort((a, b) => a.order - b.order);

  beforeEach(() => {
    pages.clear();
    sections.clear();
    nextId = 1;
    jest.clearAllMocks();
  });

  it('creates all current calculator content in explicit display order', async () => {
    await seed_international_points_calculator(
      prisma as unknown as PrismaClient,
    );

    expect(pageSections().map(({ key, order }) => ({ key, order }))).toEqual([
      { key: 'hero', order: 0 },
      { key: 'player_setup', order: 1 },
      { key: 'category_mahjong', order: 2 },
      { key: 'category_bonus_points', order: 3 },
      { key: 'hand_types', order: 4 },
      { key: 'additional_doubles', order: 5 },
      { key: 'loser', order: 6 },
      { key: 'score_summary', order: 7 },
      { key: 'rules', order: 8 },
    ]);

    const byKey = (key: string) =>
      pageSections().find((section) => section.key === key).content;
    expect(byKey('category_bonus_points').items).toHaveLength(12);
    expect(
      byKey('category_bonus_points').items.map((item) => item.points),
    ).toEqual([2, 4, 4, 8, 8, 16, 16, 32, 2, 4, 4, 8]);
    expect(byKey('hand_types').items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'pure',
          mahjongDoubles: 3,
          fishingDoubles: 2,
        }),
        expect.objectContaining({
          id: 'clean',
          mahjongDoubles: 2,
          fishingDoubles: 1,
        }),
      ]),
    );
    expect(byKey('additional_doubles').items).toHaveLength(6);
    expect(
      byKey('additional_doubles').items.every((item) => item.doubles === 1),
    ).toBe(true);
    expect(byKey('player_setup')).toMatchObject({
      playerTypeAriaLabel: 'Player type',
      playerTypes: [
        { id: 'mahjong', label: 'Mahjong Player', default: true },
        { id: 'fishing', label: 'Fishing Player', default: false },
      ],
      seatWindAriaLabel: 'Seat wind',
      seatWinds: [
        { id: 'East', label: 'East', default: true },
        { id: 'South', label: 'South', default: false },
        { id: 'West', label: 'West', default: false },
        { id: 'North', label: 'North', default: false },
      ],
    });
    expect(byKey('score_summary')).toMatchObject({
      playerLabel: 'Player',
      roundedScoreLabel: 'Rounded Score',
      shareTemplate: 'I scored {score} points in International Mahjong!',
      mobileResetLabel: 'Reset',
    });
    expect(byKey('rules')).toMatchObject({
      minimumMahjongDoubles: 3,
      roundingIncrement: 100,
      eastMultiplier: 2,
      eastWindId: 'East',
      mahjongPlayerId: 'mahjong',
      fishingPlayerId: 'fishing',
      minimumDoublesMessage: 'Requires at least {minimum} total doubles.',
    });
  });

  it('preserves CMS and SEO edits when the seed is repeated', async () => {
    await seed_international_points_calculator(
      prisma as unknown as PrismaClient,
    );
    const page = pages.get('international-points-calculator');
    const hero = pageSections()[0];
    hero.content.title = 'Edited in CMS';
    page.metaTitle = 'Edited SEO';

    await seed_international_points_calculator(
      prisma as unknown as PrismaClient,
    );

    expect(pageSections()).toHaveLength(9);
    expect(pageSections()[0].content.title).toBe('Edited in CMS');
    expect(page.metaTitle).toBe('Edited SEO');
    expect(prisma.cmsPage.upsert.mock.calls[1][0].update).toEqual({});
    expect(prisma.cmsSection.upsert.mock.calls[9][0].update).toEqual({});
  });

  it('removes only known obsolete keys scoped to this page', async () => {
    await seed_international_points_calculator(
      prisma as unknown as PrismaClient,
    );
    const pageId = pages.get('international-points-calculator').id;
    sections.set(`${pageId}:category_flowers`, {
      id: nextId++,
      pageId,
      key: 'category_flowers',
      order: 20,
      content: {},
    });
    sections.set(`${pageId}:custom_admin_section`, {
      id: nextId++,
      pageId,
      key: 'custom_admin_section',
      order: 21,
      content: {},
    });
    sections.set('999:category_flowers', {
      id: nextId++,
      pageId: 999,
      key: 'category_flowers',
      order: 0,
      content: {},
    });

    await seed_international_points_calculator(
      prisma as unknown as PrismaClient,
    );

    expect(sections.has(`${pageId}:category_flowers`)).toBe(false);
    expect(sections.has(`${pageId}:custom_admin_section`)).toBe(true);
    expect(sections.has('999:category_flowers')).toBe(true);
    expect(prisma.cmsSection.deleteMany).toHaveBeenLastCalledWith({
      where: {
        pageId,
        key: {
          in: expect.arrayContaining([
            'category_hand_structure',
            'category_flowers',
            'multipliers',
          ]),
        },
      },
    });
  });
});

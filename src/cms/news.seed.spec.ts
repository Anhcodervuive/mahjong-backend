import { PrismaClient } from '@prisma/client';
import { seedNewsPage } from '../../prisma/seeds/news.seed';

describe('News CMS seed', () => {
  let page: any;
  const sections = new Map<string, any>();
  const prisma = {
    cmsPage: {
      upsert: jest.fn(async ({ create }: any) => {
        if (!page) page = { id: 1, ...create };
        return page;
      }),
    },
    cmsSection: {
      upsert: jest.fn(async ({ create }: any) => {
        if (!sections.has(create.key)) sections.set(create.key, { id: sections.size + 1, ...create });
        return sections.get(create.key);
      }),
      findMany: jest.fn(async ({ where }: any) => [...sections.values()].filter((section) =>
        section.pageId === where.pageId && where.key.in.includes(section.key),
      )),
      findUnique: jest.fn(async ({ where }: any) => sections.get(where.pageId_key.key) ?? null),
      update: jest.fn(async ({ where, data }: any) => {
        const section = [...sections.values()].find((item) => item.id === where.id);
        Object.assign(section, data);
        return section;
      }),
      deleteMany: jest.fn(async ({ where }: any) => {
        for (const key of where.key.in) sections.delete(key);
      }),
    },
  };

  beforeEach(() => {
    page = undefined;
    sections.clear();
    jest.clearAllMocks();
  });

  it('creates one repeater containing the featured, gallery and sidebar stories', async () => {
    await seedNewsPage(prisma as unknown as PrismaClient);
    expect(page.slug).toBe('news');
    expect([...sections.keys()]).toEqual(['articles', 'hero', 'media', 'related', 'cta']);
    expect(sections.get('media').content.logos).toHaveLength(8);
    expect(sections.get('articles').content.items).toHaveLength(14);
    expect(sections.get('articles').content.items[0]).toMatchObject({ isFeatured: true, author: 'Mahjong Success' });
    expect(sections.get('articles').content.items[0].sections).toHaveLength(3);
    expect(sections.get('articles').content.items[1]).toMatchObject({ isFeatured: false, author: 'Mahjong Success', sections: [], articleUrl: '' });
    expect(sections.get('related').content).not.toHaveProperty('items');

    sections.get('hero').content.title = 'Edited News';
    sections.get('articles').content.items[1].title = 'Edited article';
    sections.get('articles').content.items[1].articleUrl = 'https://publisher.example/edited-article';
    sections.get('media').content.logos[0].name = 'Edited media logo';
    page.metaTitle = 'Edited SEO';
    await seedNewsPage(prisma as unknown as PrismaClient);

    expect(sections.size).toBe(5);
    expect(sections.get('hero').content.title).toBe('Edited News');
    expect(sections.get('articles').content.items[1].title).toBe('Edited article');
    expect(sections.get('articles').content.items[1].articleUrl).toBe('https://publisher.example/edited-article');
    expect(sections.get('media').content.logos[0].name).toBe('Edited media logo');
    expect(page.metaTitle).toBe('Edited SEO');
    expect(prisma.cmsPage.upsert.mock.calls[1][0].update).toEqual({});
    expect(prisma.cmsSection.upsert.mock.calls[5][0].update).toEqual({});
  });

  it('migrates existing edited stories into the repeater without losing them', async () => {
    page = { id: 1, slug: 'news', title: 'News' };
    sections.set('featured', { id: 1, pageId: 1, key: 'featured', content: { author: 'Editor', story: { slug: 'featured-edit', title: 'Edited feature', sections: [] } } });
    sections.set('stories', { id: 2, pageId: 1, key: 'stories', content: { items: [{ slug: 'tile-edit', title: 'Edited tile' }] } });
    sections.set('related', { id: 3, pageId: 1, key: 'related', content: { title: 'Custom heading', items: [{ slug: 'side-edit', title: 'Edited sidebar' }] } });

    await seedNewsPage(prisma as unknown as PrismaClient);
    expect(sections.get('articles').content.items.map((item: any) => item.slug)).toEqual(['featured-edit', 'tile-edit', 'side-edit']);
    expect(sections.get('articles').content.items[0].author).toBe('Editor');
    expect(sections.get('related').content).toEqual({ title: 'Custom heading' });
    expect(sections.has('featured')).toBe(false);
    expect(sections.has('stories')).toBe(false);
  });
});

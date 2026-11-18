import { Prisma, PrismaClient } from '@prisma/client';

// Existing CMS edits are never replaced when this seed is run again.
export async function seedNewsPage(prisma: PrismaClient) {
  const page = await prisma.cmsPage.upsert({
    where: { slug: 'news' },
    update: {},
    create: {
      slug: 'news',
      title: 'News',
      metaTitle: 'News | Mahjong Success',
      metaDescription: 'Updates and stories from the growing Mahjong Success community.',
    },
  });

  const sections = [
    {
      key: 'hero', name: 'News Hero', content: {
        label: 'Stories from our tables', title: 'News',
        description: 'Updates and stories from the growing Mahjong Success community.',
      },
    },
    {
      key: 'media', name: 'News Media Logos', content: {
        logos: [
          { name: 'BBC', image: '/news-media/bbc.svg' },
          { name: 'Gulf News', image: '/news-media/gulf-news.svg' },
          { name: 'Khaleej Times', image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Khaleej_Times_%282019-07-28%29.svg' },
          { name: 'The National', image: '/news-media/the-national.svg' },
          { name: 'WAM', image: '/news-media/wam.png' },
          { name: 'Dubai Media', image: '/news-media/dubai-media.png' },
          { name: 'Arabian Business', image: 'https://www.arabianbusiness.com/cloud/2026/09/18/spYtKf8d-Arabian-Business_2026_EN_black_logo.png' },
          { name: 'Gulf Today', image: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Gulf_Today_logo.png' },
        ],
      },
    },
    {
      key: 'featured', name: 'Featured News Story', content: {
        author: 'Mahjong Success',
        story: {
          slug: 'focus-confidence-and-connection',
          title: 'What Mahjong Teaches Us About Focus, Confidence and Connection',
          category: 'Community', date: 'October 21, 2026',
          image: '/news-featured-community-photo.png',
          imageAlt: 'Players enjoying a game of Mahjong together around a green table',
          sections: [
            {
              heading: 'Beyond a winning hand',
              paragraphs: [
                'Every Mahjong game offers more than a chance to complete a hand. Around the table, players practise paying attention, adapting to change and sharing a meaningful moment with the people beside them.',
                'It is a game of small decisions. A tile is drawn, the table shifts and a new possibility appears. Learning to pause and notice those changes helps players feel more present and more confident with every turn.',
              ],
            },
            {
              heading: 'A little focus goes a long way',
              paragraphs: [
                'Mahjong invites you to observe the tiles in front of you while staying aware of the game as it unfolds. You might spot a pattern you missed a moment ago or rethink a plan when the next tile arrives. That gentle rhythm of attention makes each session a fresh learning experience.',
                'There is no need to know every answer at once. Taking your time, asking a question and trying a new approach are all part of becoming comfortable at the table.',
              ],
            },
            {
              heading: 'Confidence grows together',
              paragraphs: [
                'The best learning moments often happen between turns: a helpful explanation, a shared laugh or the relief of finally recognising a familiar hand. Guided play gives everyone room to practise without pressure and to celebrate progress, however small.',
                'That is what makes a Mahjong table special. Alongside strategy and skill, it creates space for conversation, connection and friendships that last beyond the game.',
              ],
            },
          ],
        },
      },
    },
    {
      key: 'stories', name: 'News Story Tiles', content: {
        items: [
          { slug: 'mahjong-table-traditions', title: 'Mahjong Table Traditions Around the World', category: 'Culture', image: '/news-taiwanese-mahjong-photo.png', summary: 'Explore the rituals, customs and shared moments that make every Mahjong table unique.' },
          { slug: 'friendly-practice-circle', title: 'Inside a Friendly Mahjong Practice Circle', category: 'Community', image: '/news-guided-play-photo.png', summary: 'A welcoming practice circle gives players the chance to ask questions, learn together and enjoy the game.' },
          { slug: 'mahjong-night', title: 'A Fresh Perspective on Mahjong Night', category: 'Social Play', image: '/news-social-playday-photo.png', summary: 'Good company, a ready table and a little friendly competition can make for a memorable evening.' },
          { slug: 'first-few-tiles', title: 'Finding Joy in the First Few Tiles', category: 'Learning', image: '/news-first-session-photo.png', summary: 'Getting to know the tiles is the beginning of a rewarding Mahjong journey.' },
          { slug: 'stories-between-rounds', title: 'Sharing Stories Between Mahjong Rounds', category: 'Community', image: '/news-social-playday-photo.png', summary: 'The conversations between games are often as memorable as the hands themselves.' },
          { slug: 'tiles-and-tea', title: 'An Afternoon of Tiles and Tea', category: 'Social Play', image: '/news-learning-together-photo.png', summary: 'Take time to play, unwind and connect with friends around the Mahjong table.' },
          { slug: 'next-hand', title: 'Fresh Ways to See Your Next Hand', category: 'Strategy', image: '/news-strategic-thinking-photo.png', summary: 'Pause, observe the table and discover a new way to approach your next move.' },
        ],
      },
    },
    {
      key: 'related', name: 'Related News Stories', content: {
        title: 'Related Articles', buttonText: 'Discover Different Paths', buttonLink: '/#variants',
        items: [
          { slug: 'game-day-rituals', title: 'Little Rituals That Make Game Day Special', category: 'Community', image: '/news-social-playday-photo.png', summary: 'From a welcoming table to favourite traditions, the small things make game day special.' },
          { slug: 'finding-your-table', title: 'Finding Your Mahjong Table', category: 'Community', image: '/news-learning-together-photo.png', summary: 'Finding people to learn and play with can make every Mahjong session more rewarding.' },
          { slug: 'practice-checklist', title: 'A Beginner’s Mahjong Practice Checklist', category: 'Learning', image: '/news-guided-play-photo.png', summary: 'A few simple habits can help you feel ready for your next guided game.' },
          { slug: 'mahjong-and-teamwork', title: 'What Mahjong Can Teach About Teamwork', category: 'Insights', image: '/news-strategic-thinking-photo.png', summary: 'The table offers opportunities to listen, adapt and make thoughtful decisions together.' },
          { slug: 'symbols-behind-tiles', title: 'The Symbols Behind Mahjong Tiles', category: 'Game Guides', image: '/news-taiwanese-mahjong-photo.png', summary: 'Take a closer look at the suits and symbols that give Mahjong its distinctive character.' },
          { slug: 'mahjong-meetup', title: 'Making the Most of a Mahjong Meetup', category: 'For Beginners', image: '/news-first-session-photo.png', summary: 'Arrive curious, ask questions and enjoy meeting other players at the table.' },
        ],
      },
    },
    {
      key: 'cta', name: 'News Call to Action', content: {
        buttonText: 'Why Mahjong Success', buttonLink: '/why-mahjong-success',
      },
    },
  ];

  const oldSections = await prisma.cmsSection.findMany({
    where: { pageId: page.id, key: { in: ['featured', 'stories', 'related'] } },
  });
  const stored = Object.fromEntries(oldSections.map((section) => [section.key, section.content])) as Record<string, Record<string, any>>;
  const defaults = (key: string) => sections.find((section) => section.key === key)!.content as Record<string, any>;
  const featured = stored.featured ?? defaults('featured');
  const stories = stored.stories ?? defaults('stories');
  const related = stored.related ?? defaults('related');

  // The article repeater holds the featured story and every tile/sidebar story.
  // Use existing CMS content when migrating so edits already saved are retained.
  await prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'articles' } },
    update: {},
    create: {
      pageId: page.id,
      key: 'articles',
      name: 'News Articles (Repeater)',
      order: 1,
      content: {
        items: [
          { ...featured.story, author: featured.author ?? 'Mahjong Success', isFeatured: true },
          ...(Array.isArray(stories.items) ? stories.items : []),
          ...(Array.isArray(related.items) ? related.items : []),
        ],
      },
    },
  });

  // Give every older story the same editable fields as the featured story.
  // Only fill missing properties; never replace values an editor has saved.
  const articleSection = await prisma.cmsSection.findUnique({
    where: { pageId_key: { pageId: page.id, key: 'articles' } },
  });
  if (articleSection?.content && typeof articleSection.content === 'object' && !Array.isArray(articleSection.content)) {
    const content = { ...articleSection.content } as Prisma.JsonObject;
    if (Array.isArray(content.items)) {
      let changed = false;
      content.items = content.items.map((entry, index) => {
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return entry;
        const item = { ...entry } as Prisma.JsonObject;
        const defaults: Prisma.JsonObject = {
          author: 'Mahjong Success', date: '', imageAlt: '', summary: '', sections: [], isFeatured: index === 0, articleUrl: '',
        };
        for (const [key, value] of Object.entries(defaults)) {
          if (!(key in item)) { item[key] = value; changed = true; }
        }
        return item;
      });
      if (changed) {
        await prisma.cmsSection.update({ where: { id: articleSection.id }, data: { content: content as Prisma.InputJsonObject } });
      }
    }
  }

  for (const [order, section] of sections.entries()) {
    if (section.key === 'featured' || section.key === 'stories') continue;
    const content = section.key === 'related'
      ? { title: 'Related Articles', buttonText: 'Discover Different Paths', buttonLink: '/#variants' }
      : section.content;
    await prisma.cmsSection.upsert({
      where: { pageId_key: { pageId: page.id, key: section.key } },
      update: {},
      create: { pageId: page.id, order, key: section.key, name: section.name, content },
    });
  }

  // Related keeps only display settings; its old story list is now in articles.
  const relatedSection = await prisma.cmsSection.findUnique({
    where: { pageId_key: { pageId: page.id, key: 'related' } },
  });
  if (relatedSection?.content && typeof relatedSection.content === 'object' && !Array.isArray(relatedSection.content)) {
    const content = { ...relatedSection.content } as Prisma.JsonObject;
    if ('items' in content) {
      delete content.items;
      await prisma.cmsSection.update({ where: { id: relatedSection.id }, data: { content: content as Prisma.InputJsonObject } });
    }
  }
  await prisma.cmsSection.deleteMany({ where: { pageId: page.id, key: { in: ['featured', 'stories'] } } });
}

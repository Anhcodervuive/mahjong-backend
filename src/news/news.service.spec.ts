import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NewsService } from './news.service';

describe('NewsService activity', () => {
  const articleSlug = 'focus-confidence-and-connection';
  const likes = new Set<string>();
  const comments: { id: number; articleSlug: string; body: string; createdAt: Date }[] = [];
  const prisma = {
    cmsPage: { findUnique: jest.fn(async () => ({ id: 1 })) },
    cmsSection: { findUnique: jest.fn(async () => ({ content: { items: [{ slug: articleSlug }] } })) },
    newsLike: {
      count: jest.fn(async () => likes.size),
      findUnique: jest.fn(async ({ where }: any) => likes.has(where.articleSlug_visitorId.visitorId) ? {} : null),
      upsert: jest.fn(async ({ create }: any) => { likes.add(create.visitorId); }),
      deleteMany: jest.fn(async ({ where }: any) => { likes.delete(where.visitorId); }),
    },
    newsComment: {
      count: jest.fn(async () => comments.length),
      findMany: jest.fn(async () => comments.map(({ id, body, createdAt }) => ({ id, body, createdAt }))),
      create: jest.fn(async ({ data }: any) => {
        const comment = { ...data, id: comments.length + 1, createdAt: new Date() };
        comments.push(comment);
        return comment;
      }),
    },
  };
  const service = new NewsService(prisma as unknown as PrismaService);

  beforeEach(() => { likes.clear(); comments.length = 0; jest.clearAllMocks(); });

  it('counts each visitor once and persists comments for every visitor', async () => {
    expect(await service.getActivity(articleSlug, 'visitor-1')).toMatchObject({ likes: 0, commentsCount: 0, liked: false });
    await service.setLike(articleSlug, 'visitor-1', true);
    await service.setLike(articleSlug, 'visitor-1', true);
    await service.setLike(articleSlug, 'visitor-2', true);
    expect(await service.getActivity(articleSlug, 'visitor-1')).toMatchObject({ likes: 2, liked: true });

    await service.addComment(articleSlug, 'visitor-2', '  Great story!  ');
    expect(await service.getActivity(articleSlug, 'visitor-1')).toMatchObject({
      commentsCount: 1, comments: [{ body: 'Great story!' }],
    });
    await service.setLike(articleSlug, 'visitor-1', false);
    expect(await service.getActivity(articleSlug, 'visitor-1')).toMatchObject({ likes: 1, liked: false });
  });

  it('rejects activity for an article that is not in the CMS', async () => {
    await expect(service.getActivity('missing-article')).rejects.toThrow(NotFoundException);
  });
});

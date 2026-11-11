import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  private async assertArticle(slug: string) {
    if (!/^[a-z0-9-]{1,160}$/.test(slug)) throw new BadRequestException('Invalid article slug');
    const page = await this.prisma.cmsPage.findUnique({ where: { slug: 'news' }, select: { id: true } });
    if (!page) throw new NotFoundException('News article not found');
    const section = await this.prisma.cmsSection.findUnique({
      where: { pageId_key: { pageId: page.id, key: 'articles' } },
    });
    const content = section?.content;
    const items = content && typeof content === 'object' && !Array.isArray(content)
      ? (content as { items?: unknown }).items : undefined;
    if (!Array.isArray(items) || !items.some((item) => item && typeof item === 'object' && item.slug === slug)) {
      throw new NotFoundException('News article not found');
    }
  }

  async getActivity(slug: string, visitorId?: string) {
    await this.assertArticle(slug);
    const [likes, commentsCount, comments, ownLike] = await Promise.all([
      this.prisma.newsLike.count({ where: { articleSlug: slug } }),
      this.prisma.newsComment.count({ where: { articleSlug: slug } }),
      this.prisma.newsComment.findMany({
        where: { articleSlug: slug },
        orderBy: { createdAt: 'desc' },
        take: 50,
        select: { id: true, body: true, createdAt: true },
      }),
      visitorId ? this.prisma.newsLike.findUnique({
        where: { articleSlug_visitorId: { articleSlug: slug, visitorId } },
      }) : Promise.resolve(null),
    ]);

    return { likes, commentsCount, comments, liked: Boolean(ownLike) };
  }

  async setLike(slug: string, visitorId: string, liked: boolean) {
    await this.assertArticle(slug);
    if (liked) {
      await this.prisma.newsLike.upsert({
        where: { articleSlug_visitorId: { articleSlug: slug, visitorId } },
        update: {},
        create: { articleSlug: slug, visitorId },
      });
    } else {
      await this.prisma.newsLike.deleteMany({ where: { articleSlug: slug, visitorId } });
    }
    return this.getActivity(slug, visitorId);
  }

  async addComment(slug: string, visitorId: string, body: string) {
    await this.assertArticle(slug);
    const text = body.trim();
    if (!text) throw new BadRequestException('Comment cannot be empty');
    return this.prisma.newsComment.create({
      data: { articleSlug: slug, visitorId, body: text },
      select: { id: true, body: true, createdAt: true },
    });
  }
}

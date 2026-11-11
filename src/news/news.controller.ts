import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AddNewsCommentDto, NewsActivityQueryDto, SetNewsLikeDto } from './dto/news-activity.dto';
import { NewsService } from './news.service';

@Controller('news')
export class NewsController {
  constructor(private readonly news: NewsService) {}

  @Get(':slug/activity')
  getActivity(@Param('slug') slug: string, @Query() query: NewsActivityQueryDto) {
    return this.news.getActivity(slug, query.visitorId);
  }

  @Post(':slug/likes')
  setLike(@Param('slug') slug: string, @Body() input: SetNewsLikeDto) {
    return this.news.setLike(slug, input.visitorId, input.liked);
  }

  @Post(':slug/comments')
  addComment(@Param('slug') slug: string, @Body() input: AddNewsCommentDto) {
    return this.news.addComment(slug, input.visitorId, input.body);
  }
}

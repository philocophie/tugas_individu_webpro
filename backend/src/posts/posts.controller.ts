import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PostsService } from './posts.service.js';

import { AuthGuard } from '../auth/auth.guard.js';
@UseGuards(AuthGuard)

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get('stats')
  stats() {
    return this.postsService.stats();
  }

  @Get()
  findAll(@Query('q') q?: string) {
    return this.postsService.findAll(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @Post()
  create(
    @Body()
    body: { judul: string; isi: string; kategori: string; penulis?: string },
  ) {
    return this.postsService.create(body);
  }

  @Patch(':id/repost')
  toggleRepost(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.toggleRepost(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { judul?: string; isi?: string; kategori?: string },
  ) {
    return this.postsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }
}
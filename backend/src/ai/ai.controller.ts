import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { DraftPostDto } from './ai.dto.js';
import { AiService } from './ai.service.js';

@Controller('ai')
@UseGuards(AuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('draft-post')
  draftPost(@Body() dto: DraftPostDto) {
    return this.aiService.draftPost(dto.catatan);
  }
}
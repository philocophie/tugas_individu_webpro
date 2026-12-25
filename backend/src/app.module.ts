import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { PostsModule } from './posts/posts.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AiModule } from './ai/ai.module.js';

@Module({
  imports: [PrismaModule, AuthModule, AiModule, PostsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
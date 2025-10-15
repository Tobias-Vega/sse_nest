import { Module } from '@nestjs/common';
import { SseModule } from './modules/sse/sse.module';

@Module({
  imports: [SseModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

import { Body, Controller, Get, Post, Req, Res, Sse } from '@nestjs/common';
import { SseService } from './sse.service';
import { Request, Response } from 'express';

@Controller('')
export class SseController {
  constructor(private readonly sseService: SseService) {}

  @Get('events')
  events(@Req() req: Request, @Res() res: Response) {
    res.set({
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });

    res.flushHeaders();

    const clientId = this.sseService.addClient(res);

    req.on('close', () => this.sseService.removeClient(clientId));
  }

  @Post('api/notify')
  notify(
    @Body() data: any, @Res() res: Response
  ) {
    console.log("Notificación recibida", data);
    this.sseService.sendEvent(data);
    return res.status(200).json({ ok: true });
  }


  
}

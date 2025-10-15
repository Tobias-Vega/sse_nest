import { Injectable } from '@nestjs/common';
import { Response } from 'express';

interface SseClient {
  id: number;
  res: Response;
}

@Injectable()
export class SseService {

  private clients: SseClient[] = [];

  addClient(res: Response): number {
    const clientId = Date.now();

    this.clients.push({ id: clientId, res });

    console.log(`Cliente conectado: ${clientId}. Total clients: ${this.clients.length}`);

    return clientId;
  }

  removeClient(clientId: number) {
    this.clients = this.clients.filter(client => client.id !== clientId);
    console.log(`Cliente desconectado: ${clientId}. Total clients: ${this.clients.length}`);  
  }

  sendEvent(data: any) {
    this.clients.forEach(client => {
      console.log(`Enviando notificación al cliente ${client.id}`);
      this.clients.forEach(client => {
        client.res.write(`data: ${JSON.stringify(data)}\n\n`);
      });
    });
  }
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private running = false;

  start(): string {
    this.running = true;
    return 'Moteur démarré avec succès ! Vroom vroom !';
  }

  getStatus(): string {
    return this.running ? 'En marche' : 'Arrêté';
  }
}
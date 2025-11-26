import { Injectable } from '@nestjs/common';
import { MoteurRepository } from '../moteur/moteur.repository/moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private readonly moteurRepo: MoteurRepository) {}

  startEngine(): string {
    return this.moteurRepo.start();
  }

  getStatus(): string {
    return this.moteurRepo.getStatus();
  }
}
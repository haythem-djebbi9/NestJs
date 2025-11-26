import { Injectable } from '@nestjs/common';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareRepository } from '../phare/phare.repository/phare.repository';

@Injectable()
export class PhareService {
  constructor(
    private generateurService: GenerateurService,
    private phareRepo: PhareRepository,
  ) {}

  turnOnLights(): string {
    const power = this.generateurService.getPower();
    if (power > 0) {
      return this.phareRepo.turnOn();
    }
    return 'Pas d\'électricité → phares éteints';
  }
}
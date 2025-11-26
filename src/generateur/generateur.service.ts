import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurRepository } from '../generateur/generateur.repository/generateur.repository';

@Injectable()
export class GenerateurService {
  constructor(
    private moteurService: MoteurService,
    private generateurRepo: GenerateurRepository,
  ) {}

  startGenerating(): string {
    const status = this.moteurService.getStatus();
    if (status !== 'En marche') {
      return 'Impossible : le moteur doit être démarré !';
    }
    this.generateurRepo.generatePower();
    return 'Générateur produit de l\'électricité (14V)';
  }

  getPower(): number {
    return this.moteurService.getStatus() === 'En marche' ? 14 : 0;
  }
}
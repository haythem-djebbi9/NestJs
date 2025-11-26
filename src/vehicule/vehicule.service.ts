import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';
import { VehiculeRepository } from '../vehicule/vehicule.repository/vehicule.repository';

@Injectable()
export class VehiculeService {
  constructor(
    private moteurService: MoteurService,
    private generateurService: GenerateurService,
    private phareService: PhareService,
    private audioService: AudioService,
    private vehiculeRepo: VehiculeRepository,
  ) {}

  async demarrerEtRouler() {
    const log: string[] = [];

    log.push(this.moteurService.startEngine());
    log.push(this.generateurService.startGenerating());
    log.push(this.phareService.turnOnLights());
    log.push(this.audioService.playMusic());
    log.push(this.vehiculeRepo.operate());

    return {
      message: 'Véhicule 100% opérationnel !',
      étapes: log,
    };
  }
}
import { Injectable } from '@nestjs/common';
import { GenerateurService } from '../generateur/generateur.service';
import { AudioRepository } from '../audio/audio.repository/audio.repository';

@Injectable()
export class AudioService {
  constructor(
    private generateurService: GenerateurService,
    private audioRepo: AudioRepository,
  ) {}

  playMusic(): string {
    const power = this.generateurService.getPower();
    if (power > 0) {
      return this.audioRepo.playMusic();
    }
    return 'Pas d\'électricité → silence radio';
  }
}
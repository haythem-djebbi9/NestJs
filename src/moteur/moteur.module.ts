import { Module } from '@nestjs/common';
import { MoteurService } from './moteur.service';
import { MoteurRepository } from '../moteur/moteur.repository/moteur.repository';

@Module({
  providers: [MoteurService, MoteurRepository],
  exports: [MoteurService]
})
export class MoteurModule {}
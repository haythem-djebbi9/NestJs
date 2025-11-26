import { Module } from '@nestjs/common';
import { GenerateurService } from './generateur.service';
import { GenerateurRepository } from '../generateur/generateur.repository/generateur.repository';
import { MoteurModule } from '../moteur/moteur.module';

@Module({
  imports: [MoteurModule],        // On a besoin du MoteurService
  providers: [GenerateurService, GenerateurRepository],
  exports: [GenerateurService],   // Phare et Audio en auront besoin
})
export class GenerateurModule {}
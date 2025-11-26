import { Module } from '@nestjs/common';
import { PhareService } from './phare.service';
import { PhareRepository } from '../phare/phare.repository/phare.repository';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule],
  providers: [PhareService, PhareRepository],
  exports: [PhareService],
})
export class PhareModule {}
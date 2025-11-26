import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AudioRepository } from '../audio/audio.repository/audio.repository';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule],
  providers: [AudioService, AudioRepository],
  exports: [AudioService],
})
export class AudioModule {}
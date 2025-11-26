import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateurRepository {
  generatePower(): number {
    console.log('Alternateur en marche → génère 14V');
    return 14; // volts
  }
}
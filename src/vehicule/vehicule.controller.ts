import { Controller, Get } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';

@Controller('vehicule')
export class VehiculeController {
  constructor(private readonly vehiculeService: VehiculeService) {}

  @Get('demarrer')
  async demarrer() {
    return this.vehiculeService.demarrerEtRouler();
  }
}
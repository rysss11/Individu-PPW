import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiAccessGuard } from '../common/guards/api-access.guard.js';
import { AiService } from './ai.service.js';
import { DraftDestinationDto } from './dto/draft-destination.dto.js';
import { GenerateItineraryDto } from './dto/generate-itinerary.dto.js';
import { GenerateTipsDto } from './dto/generate-tips.dto.js';

@Controller('ai')
@UseGuards(ApiAccessGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('draft-destination')
  draftDestination(@Body() dto: DraftDestinationDto) {
    return this.aiService.generateDestinationDraft(dto.prompt);
  }

  @Post('itinerary')
  generateItinerary(@Body() dto: GenerateItineraryDto) {
    return this.aiService.generateItinerary(dto);
  }

  @Post('tips')
  generateTips(@Body() dto: GenerateTipsDto) {
    return this.aiService.generateTips(dto);
  }
}

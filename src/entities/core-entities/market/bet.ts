import { Expose } from 'class-transformer';

import { BaseBet } from './base-bet';

export class Bet extends BaseBet {
  @Expose({ name: 'ProviderBetId' })
  providerBetId?: string;

  @Expose({ name: 'PushProbability' })
  pushProbability?: number | null;

  @Expose({ name: 'HalfWinProbability' })
  halfWinProbability?: number | null;

  @Expose({ name: 'HalfLossProbability' })
  halfLossProbability?: number | null;
}

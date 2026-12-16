import { Expose, Type } from 'class-transformer';

import { BaseBet } from './base-bet';
import { BetSettlementProbabilities } from './bet-settlement-probabilities';

export class Bet extends BaseBet {
  @Expose({ name: 'ProviderBetId' })
  providerBetId?: string;

  @Expose({ name: 'SettlementProbabilities' })
  @Type(() => BetSettlementProbabilities)
  settlementProbabilities?: BetSettlementProbabilities;
}

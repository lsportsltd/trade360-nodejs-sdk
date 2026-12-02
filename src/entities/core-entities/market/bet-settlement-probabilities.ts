import { Expose } from 'class-transformer';

/**
 * Settlement outcome probabilities of an Asian Handicap bet.
 * Only the outcomes that apply to the bet's line are set, the others are undefined.
 */
export class BetSettlementProbabilities {
  @Expose({ name: 'p_win' })
  pWin?: number;

  @Expose({ name: 'p_half_win' })
  pHalfWin?: number;

  @Expose({ name: 'p_push' })
  pPush?: number;

  @Expose({ name: 'p_half_lose' })
  pHalfLose?: number;

  @Expose({ name: 'p_lose' })
  pLose?: number;
}

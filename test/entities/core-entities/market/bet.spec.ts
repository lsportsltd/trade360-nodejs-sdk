import { plainToInstance } from 'class-transformer';
import { Bet } from '../../../../src/entities/core-entities/market/bet';
import { BaseBet } from '../../../../src/entities/core-entities/market/base-bet';
import { BetSettlementProbabilities } from '../../../../src/entities/core-entities/market/bet-settlement-probabilities';
import { IdTransformationError } from '../../../../src/entities/errors/id-transformation.error';

describe('Bet Entity', () => {
  it('should deserialize a plain object into a Bet instance', (): void => {
    const plain = {
      Id: 1,
      Name: 'Home',
      ProviderBetId: 'PB123',
    };
    const bet = plainToInstance(Bet, plain, { excludeExtraneousValues: true });
    expect(bet).toBeInstanceOf(Bet);
    expect(bet).toBeInstanceOf(BaseBet);
    expect(bet.id).toBe('1');
    expect(bet.name).toBe('Home');
    expect(bet.providerBetId).toBe('PB123');
  });

  it('should throw IdTransformationError when Id is missing', (): void => {
    const plain = {};
    expect(() => {
      plainToInstance(Bet, plain, { excludeExtraneousValues: true });
    }).toThrow(IdTransformationError);

    try {
      plainToInstance(Bet, plain, { excludeExtraneousValues: true });
    } catch (error) {
      expect((error as IdTransformationError).message).toContain(
        'Field is required but received null or undefined',
      );
      expect((error as IdTransformationError).fieldName).toBe('Id');
    }
  });

  it('should handle missing optional properties with valid Id', (): void => {
    const plain = { Id: 123 };
    const bet = plainToInstance(Bet, plain, { excludeExtraneousValues: true });
    expect(bet.id).toBe('123');
    expect(bet.name).toBeUndefined();
    expect(bet.providerBetId).toBeUndefined();
  });

  it('should ignore extraneous properties', (): void => {
    const plain = {
      Id: 2,
      Name: 'Test Bet',
      ProviderBetId: 'PB999',
      Extra: 'ignore me',
    };
    const bet = plainToInstance(Bet, plain, { excludeExtraneousValues: true });
    expect((bet as unknown as { Extra?: unknown }).Extra).toBeUndefined();
  });

  it('should inherit all BaseBet functionality', (): void => {
    const plain = {
      Id: '11060329315062111', // Large number as string
      Name: 'Large ID Bet',
      ProviderBetId: 'PB_LARGE',
      Line: '2.5',
      Status: 1,
      Price: '1.95',
    };
    const bet = plainToInstance(Bet, plain, { excludeExtraneousValues: true });

    // Test inherited BaseBet properties
    expect(bet.id).toBe('11060329315062111');
    expect(bet.name).toBe('Large ID Bet');
    expect(bet.line).toBe('2.5');
    expect(bet.status).toBe(1);
    expect(bet.price).toBe('1.95');

    // Test Bet-specific property
    expect(bet.providerBetId).toBe('PB_LARGE');
  });

  it('should deserialize the settlement probabilities that are set', (): void => {
    const plain = {
      Id: 3,
      Name: '1',
      BaseLine: '-0.25',
      SettlementProbabilities: { p_win: 0.42, p_half_lose: 0.25, p_lose: 0.33 },
    };
    const bet = plainToInstance(Bet, plain, { excludeExtraneousValues: true });

    expect(bet.settlementProbabilities).toBeInstanceOf(BetSettlementProbabilities);
    expect(bet.settlementProbabilities?.pWin).toBe(0.42);
    expect(bet.settlementProbabilities?.pHalfWin).toBeUndefined();
    expect(bet.settlementProbabilities?.pPush).toBeUndefined();
    expect(bet.settlementProbabilities?.pHalfLose).toBe(0.25);
    expect(bet.settlementProbabilities?.pLose).toBe(0.33);
  });

  it('should deserialize every settlement outcome', (): void => {
    const plain = {
      Id: 4,
      SettlementProbabilities: {
        p_win: 0.1,
        p_half_win: 0.2,
        p_push: 0.3,
        p_half_lose: 0.15,
        p_lose: 0.25,
      },
    };
    const bet = plainToInstance(Bet, plain, { excludeExtraneousValues: true });

    expect(bet.settlementProbabilities).toEqual({
      pWin: 0.1,
      pHalfWin: 0.2,
      pPush: 0.3,
      pHalfLose: 0.15,
      pLose: 0.25,
    });
  });

  it('should leave settlement probabilities undefined when not sent', (): void => {
    const bet = plainToInstance(Bet, { Id: 5, Name: '1' }, { excludeExtraneousValues: true });

    expect(bet.settlementProbabilities).toBeUndefined();
  });

  it('should handle invalid Id values by throwing IdTransformationError', (): void => {
    const invalidValues = [null, undefined, '', '   ', NaN, Infinity, -Infinity];

    invalidValues.forEach((invalidId) => {
      expect(() => {
        plainToInstance(Bet, { Id: invalidId }, { excludeExtraneousValues: true });
      }).toThrow(IdTransformationError);
    });
  });
});

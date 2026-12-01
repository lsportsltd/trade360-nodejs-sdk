import { Expose, Type } from 'class-transformer';
import { BaseEntity } from '@entities';
/**
 * GetOutrightFixtureRequestDto class for sending request
 * to get outright fixture from the API.
 * @param timestamp The Unix timestamp of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param fromDate The Unix timestamp for the start date of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param toDate The Unix timestamp for the end date of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param sports The sport IDs to filter the outright fixture
 * @param locations The location IDs to filter the outright fixture
 * @param fixtures The fixture IDs to filter the outright fixture
 * @param tournaments The tournament IDs to filter the outright fixture
 * @returns GetOutrightFixtureRequestDto instance that
 * contains the properties for the request to get
 * outright fixture from the API.
 */

export class GetOutrightFixtureRequestDto implements BaseEntity {
  [key: string]: unknown;

  constructor(data?: unknown) {
    Object.assign(this, data);
  }

  @Expose({ name: 'Timestamp' })
  @Type(() => Number)
  timestamp?: number;

  @Expose({ name: 'FromDate' })
  @Type(() => Number)
  fromDate?: number;

  @Expose({ name: 'ToDate' })
  @Type(() => Number)
  toDate?: number;

  @Expose({ name: 'Sports' })
  @Type(() => Number)
  sports?: number[];

  @Expose({ name: 'Locations' })
  @Type(() => Number)
  locations?: number[];

  @Expose({ name: 'Fixtures' })
  @Type(() => Number)
  fixtures?: number[];

  @Expose({ name: 'Tournaments' })
  @Type(() => Number)
  tournaments?: number[];
}

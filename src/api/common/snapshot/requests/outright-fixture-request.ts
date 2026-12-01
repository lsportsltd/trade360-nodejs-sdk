import { Expose, Type } from 'class-transformer';

import { HttpRequestDto } from '@api/common/dtos';

/**
 * GetOutrightFixtureRequest class for sending request
 * to get outright fixture from the API. It extends the
 * HttpRequestDto class and contains the properties
 * for the request to get outright fixture from the API.
 * @param timestamp The Unix timestamp of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param fromDate The Unix timestamp for the start date of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param toDate The Unix timestamp for the end date of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param sports The sport IDs to filter the outright fixture
 * @param locations The location IDs to filter the outright fixture
 * @param leagues The league IDs to filter the outright fixture
 * @param fixtures The fixture IDs to filter the outright fixture
 * @param tournaments The tournament IDs to filter the outright fixture
 * @returns GetOutrightFixtureRequest instance that
 * contains the properties for the request to get
 * outright fixture from the API.
 */

export class GetOutrightFixtureRequest extends HttpRequestDto {
  @Expose()
  @Type(() => Number)
  public timestamp?: number;

  @Expose()
  @Type(() => Number)
  public fromDate?: number;

  @Expose()
  @Type(() => Number)
  public toDate?: number;

  @Expose()
  @Type(() => Number)
  sports?: number[];

  @Expose()
  @Type(() => Number)
  locations?: number[];

  @Expose()
  @Type(() => Number)
  leagues?: number[];

  @Expose()
  @Type(() => Number)
  fixtures?: number[];

  @Expose()
  @Type(() => Number)
  tournaments?: number[];
}

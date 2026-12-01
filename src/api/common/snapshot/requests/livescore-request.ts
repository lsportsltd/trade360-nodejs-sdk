import { Expose, Type } from 'class-transformer';

import { HttpRequestDto } from '@api/common/dtos';

/**
 * GetLivescoreRequest class for sending request
 * to get livescore from the API. It extends the
 * HttpRequestDto class and contains the properties
 * for the request to get livescore from the API.
 * @param timestamp The Unix timestamp of the snapshot (seconds or milliseconds since epoch; the server accepts both). Not applied to scores; the current livescore is always returned
 * @param fromDate The Unix timestamp for the start date of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param toDate The Unix timestamp for the end date of the snapshot (seconds or milliseconds since epoch; the server accepts both)
 * @param sports The sport IDs to filter the livescore
 * @param locations The location IDs to filter the livescore
 * @param leagues The league IDs to filter the livescore
 * @param fixtures The fixture IDs to filter the livescore
 * @returns GetLivescoreRequest instance that
 * contains the properties for the request to get
 * livescore from the API.
 */

export class GetLivescoreRequest extends HttpRequestDto {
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
}

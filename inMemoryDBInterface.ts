/**
 * `InMemoryDB` interface.
 */
export default abstract class InMemoryDBInterface {
  /**
   * Should insert a `field`-`value` pair to the record
   * associated with `key`.
   * If the `field` in the record already exists, replace the
   * existing value with the specified `value`.
   * If the record does not exist, a new one is created.
   */
  set(timestamp: number, key: string, field: string, value: number): void {
    // default implementation
  }

  /**
   * Should update the value of `field` in the record associated
   * with `key` to `newValue` if the current value equals
   * `expectedValue`.
   * If `expectedValue` does not match the current value, or
   * either `key` or `field` does not exist, this operation is
   * ignored.
   * This operation should return `true` if the `field` was
   * updated and `false` otherwise.
   */
  compareAndSet(
    timestamp: number,
    key: string,
    field: string,
    expectedValue: number,
    newValue: number
  ): boolean {
    // default implementation
    return false;
  }

  /**
   * Should remove the field `field` in the record associated
   * with `key` if the previous value equals `expectedValue`.
   * If `expectedValue` does not match the current value, or
   * either `key` or `field` does not exist, this operation is
   * ignored.
   * This operation should return `true` if the `field` was
   * removed and `false` otherwise.
   */
  compareAndDelete(
    timestamp: number,
    key: string,
    field: string,
    expectedValue: number
  ): boolean {
    // default implementation
    return false;
  }

  /**
   * Should return the value contained within `field` of the
   * record associated with `key`.
   * If the record or the `field` does not exist, should return
   * `null`.
   */
  get(timestamp: number, key: string, field: string): number | null {
    // default implementation
    return null;
  }

  /**
   * Should return an array of strings representing all fields and their values for a given key at a specific timestamp.
   * Each string should be in the format 'field(value)'.
   * If the record does not exist, should return an empty array.
   */
  abstract scan(timestamp: number, key: string): string[];

  /**
   * Should return an array of strings representing all fields that start with the given prefix and their values for a given key at a specific timestamp.
   * Each string should be in the format 'field(value)'.
   * If the record does not exist, should return an empty array.
   */
  abstract scanByPrefix(
    timestamp: number,
    key: string,
    prefix: string
  ): string[];

  /**
   * Should insert a `field`-`value` pair to the record associated with `key` with a TTL (time to live).
   * If the `field` in the record already exists, replace the existing value with the specified `value` and update the TTL.
   * If the record does not exist, a new one is created.
   */
  abstract setWithTTL(
    timestamp: number,
    key: string,
    field: string,
    value: number,
    ttl: number
  ): void;

  /**
   * Should update the value of `field` in the record associated with `key` to `newValue` and update the TTL if the current value equals `expectedValue`.
   * If `expectedValue` does not match the current value, or either `key` or `field` does not exist, this operation is ignored.
   * This operation should return `true` if the `field` was updated and `false` otherwise.
   */
  abstract compareAndSetWithTTL(
    timestamp: number,
    key: string,
    field: string,
    expectedValue: number,
    newValue: number,
    ttl: number
  ): boolean;

  /**
   * Should return the value contained within `field` of the record associated with `key` at a specific timestamp (atTimestamp).
   * If the record or the `field` does not exist at that time, should return `null`.
   */
  abstract getWhen(
    timestamp: number,
    key: string,
    field: string,
    atTimestamp: number
  ): number | null;
}

import InMemoryDBInterface from "./inMemoryDBInterface";

export default class InMemoryDB extends InMemoryDBInterface {
  private records: Map<string, Map<string, number>> = new Map();
  private ttlMap: Map<string, number> = new Map();
  private setTimes: Map<string, number> = new Map();
  private valueHistory: Map<
    string,
    Array<{ timestamp: number; value: number }>
  > = new Map();

  constructor() {
    super();
  }

  set(timestamp: number, key: string, field: string, value: number): void {
    const record = this.records.get(key) || new Map<string, number>();
    record.set(field, value);
    this.records.set(key, record);
    const ttlKey = `${key}:${field}`;
    this.ttlMap.delete(ttlKey);
    this.setTimes.set(ttlKey, timestamp);

    // Update value history
    const historyKey = `${key}:${field}`;
    const history = this.valueHistory.get(historyKey) || [];
    history.push({ timestamp, value });
    this.valueHistory.set(historyKey, history);
  }

  compareAndSet(
    timestamp: number,
    key: string,
    field: string,
    expectedValue: number,
    newValue: number
  ): boolean {
    const record = this.records.get(key);
    if (!record) return false;

    const currentValue = record.get(field);
    if (currentValue === undefined || currentValue !== expectedValue) {
      return false;
    }

    // Check if the field has expired
    const ttlKey = `${key}:${field}`;
    const expiryTime = this.ttlMap.get(ttlKey);
    if (expiryTime !== undefined && timestamp >= expiryTime) {
      // Clean up expired field
      record.delete(field);
      this.ttlMap.delete(ttlKey);
      if (record.size === 0) {
        this.records.delete(key);
      }
      return false;
    }

    record.set(field, newValue);
    return true;
  }

  compareAndDelete(
    timestamp: number,
    key: string,
    field: string,
    expectedValue: number
  ): boolean {
    this.checkTTL(timestamp);
    const record = this.records.get(key);
    if (!record) return false;

    const currentValue = record.get(field);
    if (currentValue === undefined || currentValue !== expectedValue) {
      return false;
    }

    record.delete(field);
    if (record.size === 0) {
      this.records.delete(key);
    }
    const ttlKey = `${key}:${field}`;
    this.ttlMap.delete(ttlKey);
    this.setTimes.delete(ttlKey);
    this.valueHistory.delete(ttlKey);
    return true;
  }

  get(timestamp: number, key: string, field: string): number | null {
    this.checkTTL(timestamp);
    const record = this.records.get(key);
    if (!record) return null;

    const value = record.get(field);
    if (value === undefined) return null;

    const ttlKey = `${key}:${field}`;
    const expiryTime = this.ttlMap.get(ttlKey);
    if (expiryTime !== undefined && timestamp >= expiryTime) {
      return null;
    }

    return value;
  }

  scan(timestamp: number, key: string): string[] {
    const record = this.records.get(key);
    if (!record) return [];

    const result: Array<[string, number]> = [];
    for (const [field, value] of record.entries()) {
      const ttlKey = `${key}:${field}`;
      const expiryTime = this.ttlMap.get(ttlKey);
      if (expiryTime !== undefined && timestamp >= expiryTime) {
        // Clean up expired field
        record.delete(field);
        this.ttlMap.delete(ttlKey);
      } else {
        result.push([field, value]);
      }
    }

    // Clean up empty record
    if (record.size === 0) {
      this.records.delete(key);
    }

    return result
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([field, value]) => `${field}(${value})`);
  }

  scanByPrefix(timestamp: number, key: string, prefix: string): string[] {
    const record = this.records.get(key);
    if (!record) return [];

    const result: Array<[string, number]> = [];
    for (const [field, value] of record.entries()) {
      if (!field.startsWith(prefix)) continue;

      const ttlKey = `${key}:${field}`;
      const expiryTime = this.ttlMap.get(ttlKey);
      if (expiryTime !== undefined && timestamp >= expiryTime) {
        // Clean up expired field
        record.delete(field);
        this.ttlMap.delete(ttlKey);
      } else {
        result.push([field, value]);
      }
    }

    // Clean up empty record
    if (record.size === 0) {
      this.records.delete(key);
    }

    return result
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([field, value]) => `${field}(${value})`);
  }

  setWithTTL(
    timestamp: number,
    key: string,
    field: string,
    value: number,
    ttl: number
  ): void {
    const record = this.records.get(key) || new Map<string, number>();
    record.set(field, value);
    this.records.set(key, record);
    const ttlKey = `${key}:${field}`;
    this.ttlMap.set(ttlKey, timestamp + ttl);
    this.setTimes.set(ttlKey, timestamp);

    // Update value history
    const historyKey = `${key}:${field}`;
    const history = this.valueHistory.get(historyKey) || [];
    history.push({ timestamp, value });
    this.valueHistory.set(historyKey, history);
  }

  compareAndSetWithTTL(
    timestamp: number,
    key: string,
    field: string,
    expectedValue: number,
    newValue: number,
    ttl: number
  ): boolean {
    const record = this.records.get(key);
    if (!record) return false;

    const currentValue = record.get(field);
    if (currentValue === undefined || currentValue !== expectedValue) {
      return false;
    }

    // Check if the field has expired
    const ttlKey = `${key}:${field}`;
    const expiryTime = this.ttlMap.get(ttlKey);
    if (expiryTime !== undefined && timestamp >= expiryTime) {
      // Clean up expired field
      record.delete(field);
      this.ttlMap.delete(ttlKey);
      if (record.size === 0) {
        this.records.delete(key);
      }
      return false;
    }

    record.set(field, newValue);
    this.ttlMap.set(ttlKey, timestamp + ttl);
    return true;
  }

  getWhen(
    timestamp: number,
    key: string,
    field: string,
    atTimestamp: number
  ): number | null {
    if (atTimestamp === 0) {
      return this.get(timestamp, key, field);
    }

    const historyKey = `${key}:${field}`;
    const history = this.valueHistory.get(historyKey);
    if (!history) return null;

    // Find the most recent value that was set before or at the requested timestamp
    let latestValue: number | null = null;
    for (const entry of history) {
      if (entry.timestamp <= atTimestamp) {
        latestValue = entry.value;
      } else {
        break;
      }
    }

    if (latestValue === null) return null;

    // Check if the value had expired at the requested timestamp
    const ttlKey = `${key}:${field}`;
    const expiryTime = this.ttlMap.get(ttlKey);
    if (expiryTime !== undefined && atTimestamp >= expiryTime) {
      return null;
    }

    return latestValue;
  }

  private checkTTL(timestamp: number): void {
    const expiredKeys = new Set<string>();
    for (const [keyField, expiryTime] of this.ttlMap.entries()) {
      if (timestamp >= expiryTime) {
        const [key, field] = keyField.split(":");
        const record = this.records.get(key);
        if (record) {
          record.delete(field);
          if (record.size === 0) {
            expiredKeys.add(key);
          }
        }
        this.ttlMap.delete(keyField);
        this.setTimes.delete(keyField);
        this.valueHistory.delete(keyField);
      }
    }
    for (const key of expiredKeys) {
      this.records.delete(key);
    }
  }
}

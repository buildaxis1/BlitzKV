import { expect } from "chai";
import InMemoryDB from "../inMemoryDB";
import InMemoryDBInterface from "../inMemoryDBInterface";

/**
 * The test class below includes 10 tests for Level 1.
 *
 * All have the same score.
 * You are not allowed to modify this file, but feel free to read the source code to better understand what is happening in every specific case.
 */
describe("Level 1 tests", () => {
  const fixedTimestamp: number = 160000000;

  let db: InMemoryDBInterface;

  beforeEach(() => {
    db = new InMemoryDB();
  });

  it("Test level 1 case 01 simple set and get 1", function () {
    this.timeout(400);
    db.set(0, "employee1", "age", 20);
    db.set(1, "employee1", "age", 30);
    db.set(2, "employee2", "age", 21);
    expect(db.get(3, "employee1", "age")).to.deep.equal(30);
  });

  it("Test level 1 case 02 simple set and get 2", function () {
    this.timeout(400);
    expect(db.get(10, "dept4", "floors")).to.be.null;
    expect(db.get(15, "dept4", "floors")).to.be.null;
    db.set(20, "dept4", "floors", 31);
    expect(db.get(22, "dept4", "floors")).to.deep.equal(31);
    expect(db.get(23, "dept4", "floors")).to.deep.equal(31);
    db.set(25, "dept4", "floors", 20);
    expect(db.get(29, "dept4", "floors")).to.deep.equal(20);
  });

  it("Test level 1 case 03 simple set get and reset", function () {
    this.timeout(400);
    db.set(10, "item1", "cost", 30);
    expect(db.get(20, "item1", "cost")).to.deep.equal(30);
    expect(db.compareAndSet(30, "item1", "cost", 35, 42)).to.be.false;
    expect(db.get(40, "item1", "cost")).to.deep.equal(30);
    expect(db.compareAndSet(50, "item1", "cost", 30, 42)).to.be.true;
    expect(db.get(60, "item1", "cost")).to.deep.equal(42);
    expect(db.compareAndDelete(70, "item1", "cost", 42)).to.be.true;
    expect(db.get(80, "item1", "cost")).to.be.null;
  });

  it("Test level 1 case 04 multiple objects with same key", function () {
    this.timeout(400);
    expect(db.compareAndSet(0, "worker1", "experience", 0, 4)).to.be.false;
    expect(db.get(1, "worker1", "experience")).to.be.null;
    db.set(2, "worker1", "experience", 4);
    db.set(3, "worker1", "age", 25);
    db.set(4, "age", "worker1", 2);
    expect(db.get(5, "worker1", "age")).to.deep.equal(25);
    expect(db.get(6, "worker1", "experience")).to.deep.equal(4);
    expect(db.get(7, "worker1", "height")).to.be.null;
    db.set(8, "worker1", "height", 170);
    db.set(9, "worker1", "height", 180);
    db.set(10, "worker1", "height", 190);
    expect(db.get(11, "worker1", "experience")).to.deep.equal(4);
    expect(db.get(12, "worker1", "age")).to.deep.equal(25);
    expect(db.get(13, "worker1", "height")).to.deep.equal(190);
    expect(db.get(14, "age", "worker1")).to.deep.equal(2);
    expect(db.compareAndSet(15, "worker1", "age", 25, 27)).to.be.true;
    expect(db.compareAndSet(16, "worker1", "age", 25, 26)).to.be.false;
    expect(db.get(17, "worker1", "age")).to.deep.equal(27);
  });

  it("Test level 1 case 05 multiple resets and deletes 1", function () {
    this.timeout(400);
    db.set(fixedTimestamp, "A", "BC", 7);
    db.set(fixedTimestamp + 1, "AB", "C", 8);
    db.set(fixedTimestamp + 2, "A", "BC", 9);
    expect(db.compareAndDelete(fixedTimestamp + 3, "BC", "A", 20)).to.be.false;
    expect(db.get(fixedTimestamp + 4, "BC", "A")).to.be.null;
    expect(db.get(fixedTimestamp + 5, "A", "BC")).to.deep.equal(9);
    expect(db.get(fixedTimestamp + 6, "AB", "C")).to.deep.equal(8);
    expect(db.compareAndSet(fixedTimestamp + 7, "A", "BC", 9, 8)).to.be.true;
    expect(db.compareAndDelete(fixedTimestamp + 8, "A", "BC", 7)).to.be.false;
    db.set(fixedTimestamp + 9, "AB", "C", 9);
    expect(db.get(fixedTimestamp + 10, "A", "BC")).to.deep.equal(8);
    expect(db.get(fixedTimestamp + 11, "AB", "C")).to.deep.equal(9);
  });

  it("Test level 1 case 06 multiple resets and deletes 2", function () {
    this.timeout(400);
    db.set(fixedTimestamp + 10, "foo", "bar", 1);
    db.set(fixedTimestamp + 20, "foo", "two", 2);
    expect(db.compareAndSet(fixedTimestamp + 30, "foo", "bar", 1, 3)).to.be
      .true;
    expect(db.compareAndSet(fixedTimestamp + 40, "foo", "bar", 31, 4)).to.be
      .false;
    expect(db.get(fixedTimestamp + 50, "foo", "bar")).to.deep.equal(3);
    expect(db.get(fixedTimestamp + 60, "foo", "two")).to.deep.equal(2);
    expect(db.compareAndSet(fixedTimestamp + 70, "foo", "two", 2, 50)).to.be
      .true;
    expect(db.compareAndSet(fixedTimestamp + 80, "foo", "bar", 3, 4)).to.be
      .true;
    expect(db.compareAndSet(fixedTimestamp + 90, "foo", "bar", 4, 5)).to.be
      .true;
    expect(db.get(fixedTimestamp + 100, "foo", "bar")).to.deep.equal(5);
    expect(db.compareAndSet(fixedTimestamp + 110, "foo", "bar", 5, 7)).to.be
      .true;
    expect(db.compareAndDelete(fixedTimestamp + 120, "foo", "bar", 7)).to.be
      .true;
    expect(db.get(fixedTimestamp + 130, "foo", "bar")).to.be.null;
    expect(db.compareAndSet(fixedTimestamp + 140, "foo", "two", 5, 40)).to.be
      .false;
    expect(db.compareAndSet(fixedTimestamp + 150, "foo", "two", 50, 4)).to.be
      .true;
    expect(db.compareAndSet(fixedTimestamp + 160, "foot", "wo", 4, 7)).to.be
      .false;
    expect(db.compareAndSet(fixedTimestamp + 170, "foo", "bar", 7, 90)).to.be
      .false;
    expect(db.get(fixedTimestamp + 180, "foo", "bar")).to.be.null;
    expect(db.get(fixedTimestamp + 190, "foo", "two")).to.deep.equal(4);
  });

  it("Test level 1 case 07 multiple resets and deletes 3", function () {
    this.timeout(400);
    db.set(1, "key1", "field1", 1);
    db.set(2, "key1", "field2", 2);
    db.set(3, "key2", "field1", 3);
    db.set(4, "key3", "field1", 4);
    db.set(5, "key3", "field2", 5);
    db.set(6, "key3", "field3", 6);
    expect(db.compareAndSet(7, "key1", "field2", 2, 7)).to.be.true;
    expect(db.compareAndSet(8, "key2", "field1", 3, 8)).to.be.true;
    expect(db.compareAndSet(9, "key3", "field1", 4, 9)).to.be.true;
    expect(db.compareAndSet(10, "key1", "field1", 2, 3)).to.be.false;
    expect(db.compareAndSet(11, "key1", "field1", 0, 3)).to.be.false;
    expect(db.compareAndSet(12, "key1", "field1", 11, 3)).to.be.false;
    expect(db.compareAndDelete(13, "key3", "field2", 0)).to.be.false;
    expect(db.compareAndDelete(14, "key2", "field1", 8)).to.be.true;
    expect(db.compareAndDelete(15, "key4", "field1", 0)).to.be.false;
    expect(db.get(16, "key1", "field1")).to.deep.equal(1);
    expect(db.get(17, "key1", "field2")).to.deep.equal(7);
    expect(db.get(18, "key2", "field1")).to.be.null;
    expect(db.get(19, "key2", "field2")).to.be.null;
    expect(db.get(20, "key3", "field1")).to.deep.equal(9);
    expect(db.get(21, "key3", "field2")).to.deep.equal(5);
    expect(db.get(22, "key3", "field3")).to.deep.equal(6);
    expect(db.get(23, "key4", "field1")).to.be.null;
  });

  it("Test level 1 case 08 random ordered operations", function () {
    this.timeout(400);
    expect(db.compareAndSet(0, "key", "key", 0, 6)).to.be.false;
    expect(db.compareAndDelete(1, "key", "key2", 0)).to.be.false;
    expect(db.get(2, "key", "key")).to.be.null;
    expect(db.get(3, "key", "key2")).to.be.null;
    db.set(4, "key", "key", 5);
    db.set(5, "foo", "bar", 1);
    db.set(6, "key", "key", 7);
    expect(db.compareAndDelete(7, "key", "bar", 1)).to.be.false;
    expect(db.get(8, "key", "key2")).to.be.null;
    expect(db.get(9, "key", "key")).to.deep.equal(7);
    expect(db.get(10, "k", "eykey")).to.be.null;
    expect(db.compareAndSet(11, "key", "key", 5, 9)).to.be.false;
    expect(db.get(12, "key", "key")).to.deep.equal(7);
  });

  it("Test level 1 case 09 mixed multiple operations 1", function () {
    this.timeout(400);
    db.set(fixedTimestamp, "a", "b", 1);
    db.set(fixedTimestamp + 1, "a", "c", 2);
    expect(db.get(fixedTimestamp + 2, "c", "a")).to.be.null;
    db.set(fixedTimestamp + 3, "a", "d", 3);
    expect(db.compareAndDelete(fixedTimestamp + 4, "a", "c", 3)).to.be.false;
    expect(db.get(fixedTimestamp + 5, "a", "c")).to.deep.equal(2);
    expect(db.compareAndDelete(fixedTimestamp + 6, "a", "c", 2)).to.be.true;
    expect(db.get(fixedTimestamp + 7, "a", "c")).to.be.null;
    db.set(fixedTimestamp + 8, "a", "e", 4);
    expect(db.compareAndSet(fixedTimestamp + 9, "a", "c", 0, 5)).to.be.false;
    expect(db.compareAndSet(fixedTimestamp + 10, "a", "c", 2, 5)).to.be.false;
    expect(db.get(fixedTimestamp + 11, "a", "c")).to.be.null;
    db.set(fixedTimestamp + 12, "a", "b", 4);
    expect(db.get(fixedTimestamp + 13, "a", "b")).to.deep.equal(4);
    expect(db.get(fixedTimestamp + 14, "a", "d")).to.deep.equal(3);
  });

  it("Test level 1 case 10 mixed multiple operations 2", function () {
    this.timeout(400);
    db.set(fixedTimestamp, "a", "a", 1);
    db.set(fixedTimestamp + 1, "a", "A", 2);
    expect(db.get(fixedTimestamp + 2, "a", "a")).to.deep.equal(1);
    expect(db.compareAndDelete(fixedTimestamp + 3, "a", "a", 0)).to.be.false;
    expect(db.get(fixedTimestamp + 4, "a", "a")).to.deep.equal(1);
    expect(db.compareAndDelete(fixedTimestamp + 5, "a", "a", 1)).to.be.true;
    expect(db.get(fixedTimestamp + 6, "a", "a")).to.be.null;
    expect(db.get(fixedTimestamp + 7, "a", "A")).to.deep.equal(2);
    expect(db.compareAndDelete(fixedTimestamp + 8, "a", "A", 2)).to.be.true;
    db.set(fixedTimestamp + 9, "a", "A", 7);
    db.set(fixedTimestamp + 10, "a", "A", 9);
    expect(db.get(fixedTimestamp + 11, "a", "a")).to.be.null;
    expect(db.get(fixedTimestamp + 12, "a", "A")).to.deep.equal(9);
  });
});

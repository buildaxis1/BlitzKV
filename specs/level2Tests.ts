import { expect } from "chai";
import InMemoryDB from "../inMemoryDB";
import InMemoryDBInterface from "../inMemoryDBInterface";

/**
 * The test class below includes 10 tests for Level 2.
 *
 * All have the same score.
 * You are not allowed to modify this file, but feel free to read the source code to better understand what is happening in every specific case.
 */
describe("Level 2 tests", () => {
  const fixedTimestamp: number = 160000000;

  let db: InMemoryDBInterface;

  beforeEach(() => {
    db = new InMemoryDB();
  });

  it("Test level 2 case 01 simple set and scan", function () {
    this.timeout(400);
    db.set(0, "employee", "age", 20);
    db.set(1, "employee", "article", 30);
    db.set(2, "employee", "particle", 40);
    let expected: string[] = ["age(20)", "article(30)"];
    expect(db.scanByPrefix(3, "employee", "a")).to.deep.equal(expected);
    expected = ["article(30)"];
    expect(db.scanByPrefix(4, "employee", "ar")).to.deep.equal(expected);
  });

  it("Test level 2 case 02 simple set get and scan", function () {
    this.timeout(400);
    expect(!!db.scan(10, "dept4").length).to.be.false;
    expect(db.get(15, "dept4", "floors")).to.be.null;
    expect(!!db.scanByPrefix(20, "dept4", "flo").length).to.be.false;
    db.set(22, "dept4", "floors", 8);
    db.set(23, "dept4", "flower", 230);
    expect(db.get(25, "dept4", "floors")).to.deep.equal(8);
    let expected: string[] = ["floors(8)", "flower(230)"];
    expect(db.scanByPrefix(29, "dept4", "flo")).to.deep.equal(expected);
    db.set(31, "dept4", "floors", 10);
    expected = ["floors(10)", "flower(230)"];
    expect(db.scanByPrefix(35, "dept4", "flo")).to.deep.equal(expected);
    expected = ["flower(230)"];
    expect(db.scanByPrefix(38, "dept4", "flow")).to.deep.equal(expected);
  });

  it("Test level 2 case 03 simple reset and scan", function () {
    this.timeout(400);
    db.set(10, "item1", "cost", 20);
    expect(db.get(20, "item1", "cost")).to.deep.equal(20);
    let expected: string[] = ["cost(20)"];
    expect(db.scanByPrefix(30, "item1", "c")).to.deep.equal(expected);
    expect(db.compareAndSet(40, "item1", "cost", 20, 50)).to.be.true;
    expected = ["cost(50)"];
    expect(db.scan(50, "item1")).to.deep.equal(expected);
    expect(db.compareAndDelete(60, "item1", "cost", 20)).to.be.false;
    expect(db.compareAndDelete(70, "item1", "cost", 50)).to.be.true;
    expect(!!db.scanByPrefix(80, "item1", "cost").length).to.be.false;
    db.set(90, "item1", "cost", 70);
    expected = ["cost(70)"];
    expect(db.scan(100, "item1")).to.deep.equal(expected);
  });

  it("Test level 2 case 04 multiple objects with same field 1", function () {
    this.timeout(400);
    db.set(0, "worker1", "experience", 8);
    db.set(1, "worker1", "age", 30);
    db.set(2, "age", "age", 5);
    db.set(3, "age", "worker1", 2);
    expect(!!db.scanByPrefix(4, "", "age").length).to.be.false;
    expect(db.compareAndSet(5, "worker1", "height", 0, 170)).to.be.false;
    let expected: string[] = ["age(30)", "experience(8)"];
    expect(db.scan(6, "worker1")).to.deep.equal(expected);
    db.set(7, "worker1", "height", 170);
    expected = ["age(30)", "experience(8)", "height(170)"];
    expect(db.scan(8, "worker1")).to.deep.equal(expected);
  });

  it("Test level 2 case 05 multiple objects with same field 2", function () {
    this.timeout(400);
    db.set(fixedTimestamp, "a", "b", 1);
    db.set(fixedTimestamp + 1, "aaa", "bbb", 2);
    db.set(fixedTimestamp + 2, "a", "bb", 3);
    db.set(fixedTimestamp + 3, "aaa", "bb", 4);
    db.set(fixedTimestamp + 4, "a", "bc", 5);
    let expected: string[] = ["b(1)", "bb(3)", "bc(5)"];
    expect(db.scanByPrefix(fixedTimestamp + 5, "a", "b")).to.deep.equal(
      expected
    );
    expect(db.compareAndDelete(fixedTimestamp + 6, "a", "bb", 3)).to.be.true;
    expected = ["b(1)", "bc(5)"];
    expect(db.scanByPrefix(fixedTimestamp + 7, "a", "b")).to.deep.equal(
      expected
    );
    expect(db.compareAndDelete(fixedTimestamp + 8, "a", "b", 1)).to.be.true;
    expect(db.compareAndDelete(fixedTimestamp + 9, "a", "bc", 5)).to.be.true;
    expect(!!db.scanByPrefix(fixedTimestamp + 10, "a", "bc").length).to.be
      .false;
    expect(db.compareAndDelete(fixedTimestamp + 11, "aaa", "bbb", 4)).to.be
      .false;
    expected = ["bb(4)", "bbb(2)"];
    expect(db.scanByPrefix(fixedTimestamp + 12, "aaa", "b")).to.deep.equal(
      expected
    );
    expect(db.compareAndSet(fixedTimestamp + 13, "aaa", "bbb", 2, 7)).to.be
      .true;
    expected = ["bb(4)", "bbb(7)"];
    expect(db.scanByPrefix(fixedTimestamp + 14, "aaa", "bb")).to.deep.equal(
      expected
    );
    expect(db.compareAndSet(fixedTimestamp + 15, "aaa", "bbb", 5, 9)).to.be
      .false;
    expect(db.compareAndSet(fixedTimestamp + 16, "aaa", "bbb", 9, 1)).to.be
      .false;
    expected = ["bbb(7)"];
    expect(db.scanByPrefix(fixedTimestamp + 17, "aaa", "bbb")).to.deep.equal(
      expected
    );
    expect(db.compareAndDelete(fixedTimestamp + 18, "aaa", "bbb", 7)).to.be
      .true;
    expect(db.compareAndDelete(fixedTimestamp + 19, "aaa", "bb", 4)).to.be.true;
    expect(!!db.scanByPrefix(fixedTimestamp + 20, "aaa", "b").length).to.be
      .false;
    db.set(fixedTimestamp + 21, "a", "bc", 5);
    db.set(fixedTimestamp + 22, "aaa", "bb", 4);
    db.set(fixedTimestamp + 23, "a", "bb", 3);
    db.set(fixedTimestamp + 24, "aaa", "bbb", 2);
    db.set(fixedTimestamp + 25, "a", "b", 1);
    expected = ["b(1)", "bb(3)", "bc(5)"];
    expect(db.scanByPrefix(fixedTimestamp + 26, "a", "b")).to.deep.equal(
      expected
    );
    expect(db.compareAndSet(fixedTimestamp + 27, "a", "b", 2, 7)).to.be.false;
    expected = ["bb(3)"];
    expect(db.scanByPrefix(fixedTimestamp + 28, "a", "bb")).to.deep.equal(
      expected
    );
    expect(db.compareAndDelete(fixedTimestamp + 29, "a", "b", 1)).to.be.true;
    db.set(fixedTimestamp + 30, "a", "bb", 7);
    expected = ["bb(7)", "bc(5)"];
    expect(db.scanByPrefix(fixedTimestamp + 31, "a", "b")).to.deep.equal(
      expected
    );
  });

  it("Test level 2 case 06 resets", function () {
    this.timeout(400);
    db.set(fixedTimestamp + 10, "foo", "bar", 1);
    db.set(fixedTimestamp + 20, "foo", "two", 2);
    db.set(fixedTimestamp + 30, "foo", "bar", 3);
    expect(db.get(fixedTimestamp + 40, "foo", "bar")).to.deep.equal(3);
    expect(db.compareAndSet(fixedTimestamp + 50, "foo", "bar", 1, 8)).to.be
      .false;
    let expected: string[] = ["bar(3)"];
    expect(db.scanByPrefix(fixedTimestamp + 60, "foo", "b")).to.deep.equal(
      expected
    );
    expect(db.compareAndSet(fixedTimestamp + 70, "foo", "two", 2, 4)).to.be
      .true;
    expect(db.compareAndDelete(fixedTimestamp + 80, "foo", "bar", 8)).to.be
      .false;
    expected = ["bar(3)", "two(4)"];
    expect(db.scan(fixedTimestamp + 90, "foo")).to.deep.equal(expected);
    db.set(fixedTimestamp + 100, "foo", "two", 7);
    db.set(fixedTimestamp + 110, "foo", "two", 4);
    expect(db.compareAndSet(fixedTimestamp + 120, "foo", "two", 4, 9)).to.be
      .true;
    expect(db.compareAndSet(fixedTimestamp + 130, "foo", "bar", 0, 7)).to.be
      .false;
    db.set(fixedTimestamp + 140, "foo", "bar", 8);
    db.set(fixedTimestamp + 150, "foo", "box", 10);
    expected = ["bar(8)", "box(10)"];
    expect(db.scanByPrefix(fixedTimestamp + 160, "foo", "b")).to.deep.equal(
      expected
    );
    expect(db.get(fixedTimestamp + 170, "foo", "two")).to.deep.equal(9);
  });

  it("Test level 2 case 07 resets and deletes with same keys", function () {
    this.timeout(400);
    db.set(1, "key1", "field1", 1);
    db.set(2, "key1", "field2", 2);
    db.set(3, "key2", "field1", 3);
    db.set(4, "key3", "field1", 4);
    db.set(5, "key3", "field2", 5);
    db.set(6, "key3", "field3", 6);
    db.set(7, "key3", "final", 10);
    let expected: string[] = ["field1(4)", "field2(5)", "field3(6)"];
    expect(db.scanByPrefix(8, "key3", "fie")).to.deep.equal(expected);
    expect(db.compareAndSet(9, "key1", "field2", 2, 7)).to.be.true;
    expect(db.compareAndSet(10, "key2", "field1", 3, 8)).to.be.true;
    expect(db.compareAndSet(11, "key3", "field1", 4, 9)).to.be.true;
    expected = ["field1(1)", "field2(7)"];
    expect(db.scanByPrefix(12, "key1", "fi")).to.deep.equal(expected);
    expect(db.compareAndDelete(13, "key1", "field1", 1)).to.be.true;
    expect(db.compareAndDelete(14, "key3", "field2", 5)).to.be.true;
    expect(db.compareAndDelete(15, "key2", "field1", 8)).to.be.true;
    expect(db.compareAndDelete(16, "key4", "field1", 0)).to.be.false;
    expected = ["field2(7)"];
    expect(db.scanByPrefix(17, "key1", "fi")).to.deep.equal(expected);
    expect(!!db.scanByPrefix(18, "key2", "fie").length).to.be.false;
    expected = ["field1(9)", "field3(6)", "final(10)"];
    expect(db.scanByPrefix(19, "key3", "f")).to.deep.equal(expected);
    expect(!!db.scan(20, "key4").length).to.be.false;
  });

  it("Test level 2 case 08 random ordered operations", function () {
    this.timeout(400);
    expect(db.compareAndSet(0, "key", "key", 10, 20)).to.be.false;
    expect(db.compareAndSet(1, "key", "key2", 0, 0)).to.be.false;
    expect(!!db.scanByPrefix(2, "key", "key").length).to.be.false;
    expect(db.get(3, "A", "B")).to.be.null;
    expect(db.get(4, "key", "key")).to.be.null;
    expect(!!db.scanByPrefix(5, "key", "k").length).to.be.false;
    expect(!!db.scanByPrefix(6, "key", "k").length).to.be.false;
    db.set(7, "key", "key", 7);
    db.set(8, "foo", "bar", 10);
    expect(db.compareAndSet(9, "key", "bar", 0, 0)).to.be.false;
    expect(db.get(10, "key", "key")).to.deep.equal(7);
    expect(db.compareAndSet(11, "key", "key", 6, 9)).to.be.false;
    let expected: string[] = ["key(7)"];
    expect(db.scanByPrefix(12, "key", "key")).to.deep.equal(expected);
  });

  it("Test level 2 case 09 mixed multiple operations 1", function () {
    this.timeout(400);
    db.set(fixedTimestamp, "a", "b", 100);
    db.set(fixedTimestamp + 1, "a", "c", 200);
    expect(db.get(fixedTimestamp + 2, "c", "a")).to.be.null;
    let expected: string[] = ["b(100)", "c(200)"];
    expect(db.scan(fixedTimestamp + 3, "a")).to.deep.equal(expected);
    db.set(fixedTimestamp + 4, "a", "d", 300);
    expect(db.compareAndSet(fixedTimestamp + 5, "a", "c", 100, 100)).to.be
      .false;
    expect(db.compareAndSet(fixedTimestamp + 6, "a", "c", 100, 50)).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 7, "a", "b", 100)).to.be.true;
    expect(db.compareAndSet(fixedTimestamp + 8, "a", "b", 0, 30)).to.be.false;
    db.set(fixedTimestamp + 9, "a", "b", 500);
    expected = ["b(500)"];
    expect(db.scanByPrefix(fixedTimestamp + 10, "a", "b")).to.deep.equal(
      expected
    );
  });

  it("Test level 2 case 10 mixed multiple operations 2", function () {
    this.timeout(400);
    db.set(fixedTimestamp, "a", "a", 1);
    db.set(fixedTimestamp + 1, "a", "b", 0);
    let expected: string[] = ["a(1)", "b(0)"];
    expect(db.scan(fixedTimestamp + 2, "a")).to.deep.equal(expected);
    expect(db.compareAndDelete(fixedTimestamp + 3, "a", "a", 1)).to.be.true;
    expect(db.compareAndDelete(fixedTimestamp + 4, "a", "b", 0)).to.be.true;
    expect(db.compareAndSet(fixedTimestamp + 5, "a", "b", 0, 7)).to.be.false;
    db.set(fixedTimestamp + 6, "a", "b", 12);
    expected = ["b(12)"];
    expect(db.scan(fixedTimestamp + 7, "a")).to.deep.equal(expected);
    expect(db.scan(fixedTimestamp + 8, "a")).to.deep.equal(expected);
    expect(db.get(fixedTimestamp + 9, "a", "b")).to.deep.equal(12);
    db.set(fixedTimestamp + 10, "b", "b", 18);
    expect(db.scan(fixedTimestamp + 11, "a")).to.deep.equal(expected);
  });
});

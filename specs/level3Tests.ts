import { expect } from "chai";
import InMemoryDB from "../inMemoryDB";
import InMemoryDBInterface from "../inMemoryDBInterface";

/**
 * The test class below includes 10 tests for Level 3.
 *
 * All have the same score.
 * You are not allowed to modify this file, but feel free to read the source code to better understand what is happening in every specific case.
 */
describe("Level 3 tests", () => {
  const fixedTimestamp: number = 160000000;

  let db: InMemoryDBInterface;

  beforeEach(() => {
    db = new InMemoryDB();
  });

  it("Test level 3 case 01 simple set and get", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp, "foo", "bar", 150, 50);
    expect(db.get(fixedTimestamp + 20, "foo", "bar")).to.deep.equal(150);
    expect(db.get(fixedTimestamp + 30, "foo", "bar")).to.deep.equal(150);
    expect(db.get(fixedTimestamp + 50, "foo", "bar")).to.be.null;
    expect(db.get(fixedTimestamp + 80, "foo", "bar")).to.be.null;
  });

  it("Test level 3 case 02 simple set get and scan", function () {
    this.timeout(400);
    expect(!!db.scan(fixedTimestamp + 10, "").length).to.be.false;
    expect(db.get(fixedTimestamp + 12, "key1", "key2")).to.be.null;
    expect(!!db.scanByPrefix(fixedTimestamp + 13, "key1", "key3").length).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 20, "key1", "key2", 70, 20);
    db.setWithTTL(fixedTimestamp + 21, "a", "b", 52, 39);
    expect(db.get(fixedTimestamp + 22, "key1", "key2")).to.deep.equal(70);
    let expected: string[] = ["key2(70)"];
    expect(db.scanByPrefix(fixedTimestamp + 30, "key1", "k")).to.deep.equal(
      expected
    );
    expect(db.scan(fixedTimestamp + 32, "key1")).to.deep.equal(expected);
    expect(!!db.scanByPrefix(fixedTimestamp + 50, "key1", "k").length).to.be
      .false;
    expect(!!db.scanByPrefix(fixedTimestamp + 60, "key1", "k").length).to.be
      .false;
  });

  it("Test level 3 case 03 simple set get cas and scan", function () {
    this.timeout(400);
    db.set(fixedTimestamp + 100, "foo", "bar", 1);
    db.setWithTTL(fixedTimestamp + 170, "key", "key", 2, 680);
    expect(db.get(fixedTimestamp + 400, "foo", "bar")).to.deep.equal(1);
    let expected: string[] = ["key(2)"];
    expect(db.scanByPrefix(fixedTimestamp + 700, "key", "k")).to.deep.equal(
      expected
    );
    expect(db.compareAndSet(fixedTimestamp + 880, "foo", "bar", 1, 6)).to.be
      .true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 900, "key", "key", 2, 7, 200)
    ).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 920, "foo", "bar", 6)).to.be
      .true;
    expect(!!db.scan(fixedTimestamp + 950, "foo").length).to.be.false;
    db.setWithTTL(fixedTimestamp + 970, "key", "key", 2, 230);
    db.setWithTTL(fixedTimestamp + 980, "foo", "bar", 1, 600);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 1000, "foo", "bar", 1, 4, 300)
    ).to.be.true;
    expect(db.compareAndSet(fixedTimestamp + 1200, "key", "key", 2, 5)).to.be
      .false;
    expect(!!db.scan(fixedTimestamp + 1250, "key").length).to.be.false;
    expect(!!db.scan(fixedTimestamp + 1300, "foo").length).to.be.false;
  });

  it("Test level 3 case 04 multiple objects with same key 1", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp, "foo", "bar", 10, 100);
    let expected: string[] = ["bar(10)"];
    expect(db.scanByPrefix(fixedTimestamp + 25, "foo", "b")).to.deep.equal(
      expected
    );
    db.setWithTTL(fixedTimestamp + 30, "foo", "key1", 1, 70);
    db.setWithTTL(fixedTimestamp + 35, "foo", "key2", 4, 65);
    db.setWithTTL(fixedTimestamp + 40, "key1", "foo", 8, 260);
    expected = ["key1(1)", "key2(4)"];
    expect(db.scanByPrefix(fixedTimestamp + 50, "foo", "key")).to.deep.equal(
      expected
    );
    db.setWithTTL(fixedTimestamp + 60, "foo", "key3", 10, 20);
    expected = ["key1(1)", "key2(4)", "key3(10)"];
    expect(db.scanByPrefix(fixedTimestamp + 70, "foo", "key")).to.deep.equal(
      expected
    );
    expected = ["foo(8)"];
    expect(db.scan(fixedTimestamp + 80, "key1")).to.deep.equal(expected);
    expect(!!db.scan(fixedTimestamp + 100, "foo").length).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 110, "foo", "bar", 10)).to.be
      .false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 120, "foo", "key1", 1, 100, 30)
    ).to.be.false;
    expect(db.compareAndSet(fixedTimestamp + 125, "foo", "key2", 0, 150)).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 130, "foo", "k", 70, 40);
    expected = ["k(70)"];
    expect(db.scan(fixedTimestamp + 140, "foo")).to.deep.equal(expected);
    expect(db.get(fixedTimestamp + 152, "foo", "key1")).to.be.null;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 153, "key1", "foo", 8, 12, 1)
    ).to.be.true;
    expect(!!db.scanByPrefix(fixedTimestamp + 155, "key1", "fo").length).to.be
      .false;
    expect(db.compareAndDelete(fixedTimestamp + 158, "foo", "key2", 150)).to.be
      .false;
    db.set(fixedTimestamp + 160, "key1", "foo", 70);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 164, "key1", "foo", 70, 30, 60)
    ).to.be.true;
    expect(!!db.scanByPrefix(fixedTimestamp + 165, "key1", "fox").length).to.be
      .false;
    expected = ["foo(30)"];
    expect(db.scanByPrefix(fixedTimestamp + 170, "key1", "fo")).to.deep.equal(
      expected
    );
  });

  it("Test level 3 case 05 multiple objects with same key 2", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 10, "a", "b", 1, 90);
    db.setWithTTL(fixedTimestamp + 15, "aaa", "bbb", 2, 175);
    db.setWithTTL(fixedTimestamp + 20, "a", "bb", 3, 60);
    db.setWithTTL(fixedTimestamp + 22, "aaa", "bb", 4, 198);
    db.setWithTTL(fixedTimestamp + 24, "a", "bc", 5, 46);
    db.setWithTTL(fixedTimestamp + 25, "a", "bbc", 6, 146);
    let expected: string[] = ["b(1)", "bb(3)", "bbc(6)", "bc(5)"];
    expect(db.scanByPrefix(fixedTimestamp + 30, "a", "b")).to.deep.equal(
      expected
    );
    db.setWithTTL(fixedTimestamp + 38, "a", "bcc", 7, 12);
    expect(db.scanByPrefix(fixedTimestamp + 50, "a", "b")).to.deep.equal(
      expected
    );
    expect(db.compareAndDelete(fixedTimestamp + 55, "a", "bc", 1)).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 60, "a", "bc", 2)).to.be.false;
    expect(db.compareAndSetWithTTL(fixedTimestamp + 65, "aaa", "bb", 4, 7, 40))
      .to.be.true;
    db.setWithTTL(fixedTimestamp + 80, "a", "bb", 5, 100);
    expected = ["b(1)", "bb(5)", "bbc(6)"];
    expect(db.scanByPrefix(fixedTimestamp + 95, "a", "b")).to.deep.equal(
      expected
    );
    expected = ["bbb(2)"];
    expect(db.scan(fixedTimestamp + 120, "aaa")).to.deep.equal(expected);
    expect(!!db.scanByPrefix(fixedTimestamp + 160, "a", "c").length).to.be
      .false;
  });

  it("Test level 3 case 06 resets", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 30, "foo", "bar", 1, 90);
    db.setWithTTL(fixedTimestamp + 40, "foo", "two", 2, 60);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 41, "loo", "boo", 0, 4, 700)
    ).to.be.false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 42, "foo", "two", 2, 3, 108)
    ).to.be.true;
    expect(db.compareAndSetWithTTL(fixedTimestamp + 50, "foo", "bar", 1, 4, 30))
      .to.be.true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 52, "foo", "bar", 1, 5, 100)
    ).to.be.false;
    expect(db.get(fixedTimestamp + 90, "foo", "bar")).to.be.null;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 92, "foo", "bar", 4, 5, 100)
    ).to.be.false;
    expect(!!db.scanByPrefix(fixedTimestamp + 95, "foo", "b").length).to.be
      .false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 100, "foo", "two", 3, 5, 100)
    ).to.be.true;
    db.set(fixedTimestamp + 120, "foo", "bar", 7);
    let expected: string[] = ["bar(7)", "two(5)"];
    expect(db.scan(fixedTimestamp + 140, "foo")).to.deep.equal(expected);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 150, "foo", "two", 5, 4, 40)
    ).to.be.true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 160, "foo", "two", 4, 4, 20)
    ).to.be.true;
    db.setWithTTL(fixedTimestamp + 170, "foo", "bar", 7, 10);
    expect(!!db.scanByPrefix(fixedTimestamp + 190, "foo", "t").length).to.be
      .false;
    expect(db.get(fixedTimestamp + 192, "foo", "two")).to.be.null;
    expect(db.get(fixedTimestamp + 200, "foo", "bar")).to.be.null;
  });

  it("Test level 3 case 07 resets and deletes with same keys", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 5, "key1", "field1", 1, 95);
    db.setWithTTL(fixedTimestamp + 6, "key1", "field2", 2, 44);
    db.setWithTTL(fixedTimestamp + 7, "key2", "field1", 3, 33);
    db.setWithTTL(fixedTimestamp + 8, "key3", "field1", 4, 82);
    db.setWithTTL(fixedTimestamp + 9, "key3", "field2", 5, 103);
    db.setWithTTL(fixedTimestamp + 10, "key3", "field3", 6, 90);
    expect(!!db.scanByPrefix(fixedTimestamp + 11, "key", "fi").length).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 12, "key3", "fixed", 6, 200);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 20, "key1", "field2", 2, 7, 40)
    ).to.be.true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 21, "key2", "field1", 3, 8, 29)
    ).to.be.true;
    expect(db.compareAndSet(fixedTimestamp + 22, "key3", "field1", 4, 151)).to
      .be.true;
    expect(
      db.compareAndSetWithTTL(
        fixedTimestamp + 23,
        "key3",
        "field1",
        151,
        92,
        70
      )
    ).to.be.true;
    expect(db.get(fixedTimestamp + 30, "key1", "field1")).to.deep.equal(1);
    let expected: string[] = ["field1(1)"];
    expect(db.scanByPrefix(fixedTimestamp + 80, "key1", "fi")).to.deep.equal(
      expected
    );
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 82, "key1", "field2", 5, 7, 100)
    ).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 85, "key3", "field2", 5)).to.be
      .true;
    db.setWithTTL(fixedTimestamp + 87, "key2", "field1", 8, 10);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 100, "key4", "field1", 0, 50, 90)
    ).to.be.false;
    expect(!!db.scanByPrefix(fixedTimestamp + 110, "key3", "fie").length).to.be
      .false;
  });

  it("Test level 3 case 08 random ordered operations", function () {
    this.timeout(400);
    expect(db.compareAndDelete(fixedTimestamp + 10, "key", "key", 0)).to.be
      .false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 20, "key", "key2", 7, 0, 100)
    ).to.be.false;
    expect(!!db.scanByPrefix(fixedTimestamp + 25, "key", "key").length).to.be
      .false;
    expect(db.get(fixedTimestamp + 30, "A", "B")).to.be.null;
    expect(db.get(fixedTimestamp + 40, "key", "key")).to.be.null;
    expect(!!db.scanByPrefix(fixedTimestamp + 50, "key", "k").length).to.be
      .false;
    expect(db.compareAndSet(fixedTimestamp + 52, "key", "key", 0, 50)).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 60, "key", "key", 700, 1940);
    db.setWithTTL(fixedTimestamp + 70, "foo", "bar", 800, 101);
    expect(db.get(fixedTimestamp + 100, "key", "key")).to.deep.equal(700);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 120, "key", "key", 700, 90, 20)
    ).to.be.true;
    expect(!!db.scanByPrefix(fixedTimestamp + 150, "key", "key").length).to.be
      .false;
  });

  it("Test level 3 case 09 mixed multiple operations 1", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp, "a", "b", 1, 20);
    db.setWithTTL(fixedTimestamp + 15, "a", "c", 2, 35);
    expect(db.get(fixedTimestamp + 17, "c", "a")).to.be.null;
    let expected: string[] = ["c(2)"];
    expect(db.scan(fixedTimestamp + 25, "a")).to.deep.equal(expected);
    db.setWithTTL(fixedTimestamp + 30, "a", "b", 50, 70);
    expect(db.compareAndDelete(fixedTimestamp + 50, "a", "b", 50)).to.be.true;
    expect(db.compareAndDelete(fixedTimestamp + 51, "a", "b", 50)).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 52, "a", "b", 0)).to.be.false;
    db.set(fixedTimestamp + 53, "a", "e", 50);
    expect(db.compareAndSetWithTTL(fixedTimestamp + 54, "a", "c", 2, 10, 100))
      .to.be.false;
    db.setWithTTL(fixedTimestamp + 58, "a", "f", 100, 4);
    expect(db.get(fixedTimestamp + 60, "a", "c")).to.be.null;
    expect(!!db.scanByPrefix(fixedTimestamp + 65, "a", "cc").length).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 120, "a", "b", 30, 50);
    expect(!!db.scanByPrefix(fixedTimestamp + 200, "a", "a").length).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 205, "a", "b", 5, 30);
    db.setWithTTL(fixedTimestamp + 206, "a", "c", 5, 70);
    expected = ["c(5)", "e(50)"];
    expect(db.scan(fixedTimestamp + 250, "a")).to.deep.equal(expected);
    expect(db.scan(fixedTimestamp + 265, "a")).to.deep.equal(expected);
    db.setWithTTL(fixedTimestamp + 500, "a", "b", 1, 4 * fixedTimestamp);
    expected = ["b(1)"];
    expect(db.scanByPrefix(5 * fixedTimestamp + 300, "a", "b")).to.deep.equal(
      expected
    );
    expected = ["e(50)"];
    expect(db.scan(6 * fixedTimestamp, "a")).to.deep.equal(expected);
  });

  it("Test level 3 case 10 mixed multiple operations 2", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp, "a", "a", 200, 40);
    db.setWithTTL(fixedTimestamp + 10, "a", "d", 100, 60);
    let expected: string[] = ["a(200)", "d(100)"];
    expect(db.scan(fixedTimestamp + 20, "a")).to.deep.equal(expected);
    expect(db.compareAndSet(fixedTimestamp + 30, "a", "a", 100, 200)).to.be
      .false;
    expect(db.compareAndSetWithTTL(fixedTimestamp + 50, "a", "d", 100, 30, 20))
      .to.be.true;
    db.setWithTTL(fixedTimestamp + 60, "a", "d", 20, 2);
    expect(db.compareAndSetWithTTL(fixedTimestamp + 65, "a", "d", 20, 50, 5)).to
      .be.false;
    expect(!!db.scanByPrefix(fixedTimestamp + 68, "a", "a").length).to.be.false;
    expect(!!db.scan(fixedTimestamp + 70, "a").length).to.be.false;
    expect(db.get(fixedTimestamp + 72, "a", "d")).to.be.null;
    db.set(fixedTimestamp + 100, "d", "d", 3);
    expected = ["d(3)"];
    expect(db.scan(fixedTimestamp + 170, "d")).to.deep.equal(expected);
    expect(db.compareAndSetWithTTL(fixedTimestamp + 200, "d", "d", 3, 30, 10))
      .to.be.true;
    expect(!!db.scan(fixedTimestamp + 220, "d").length).to.be.false;
    db.setWithTTL(fixedTimestamp + 300, "d", "d", 100, 30);
    expect(db.compareAndDelete(fixedTimestamp + 310, "d", "d", 100)).to.be.true;
    db.set(fixedTimestamp + 311, "d", "d", 500);
    expect(!!db.scan(fixedTimestamp + 400, "a").length).to.be.false;
    expected = ["d(500)"];
    expect(db.scan(5 * fixedTimestamp, "d")).to.deep.equal(expected);
  });
});

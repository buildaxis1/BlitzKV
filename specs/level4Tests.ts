import { expect } from "chai";
import InMemoryDB from "../inMemoryDB";
import InMemoryDBInterface from "../inMemoryDBInterface";

/**
 * The test class below includes 10 tests for Level 4.
 *
 * All have the same score.
 * You are not allowed to modify this file, but feel free to read the source code to better understand what is happening in every specific case.
 */
describe("Level 4 tests", () => {
  const fixedTimestamp: number = 160000000;

  let db: InMemoryDBInterface;

  beforeEach(() => {
    db = new InMemoryDB();
  });

  it("Test level 4 case 01 simple set and get", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 4, "foo", "bar", 5, 26);
    expect(db.get(fixedTimestamp + 20, "foo", "bar")).to.deep.equal(5);
    expect(db.get(fixedTimestamp + 30, "foo", "bar")).to.be.null;
    expect(db.get(fixedTimestamp + 50, "foo", "bar")).to.be.null;
    expect(
      db.getWhen(fixedTimestamp + 100, "foo", "bar", fixedTimestamp + 25)
    ).to.deep.equal(5);
    expect(db.getWhen(fixedTimestamp + 120, "foo", "bar", fixedTimestamp + 2))
      .to.be.null;
  });

  it("Test level 4 case 02 simple operations with get 1", function () {
    this.timeout(400);
    expect(db.getWhen(fixedTimestamp + 20, "key1", "key2", fixedTimestamp + 19))
      .to.be.null;
    expect(db.get(fixedTimestamp + 21, "key1", "key2")).to.be.null;
    expect(db.compareAndDelete(fixedTimestamp + 25, "key1", "key2", 0)).to.be
      .false;
    expect(db.get(fixedTimestamp + 30, "key1", "key2")).to.be.null;
    expect(!!db.scanByPrefix(fixedTimestamp + 50, "key1", "key").length).to.be
      .false;
    db.setWithTTL(fixedTimestamp + 200, "key1", "key2", 50, 300);
    db.setWithTTL(fixedTimestamp + 300, "a", "b", 30, 100);
    expect(db.get(fixedTimestamp + 320, "key1", "key2")).to.deep.equal(50);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 325, "key1", "key2", 50, 40, 30)
    ).to.be.true;
    expect(
      db.getWhen(fixedTimestamp + 330, "key1", "key2", fixedTimestamp + 190)
    ).to.be.null;
    expect(
      db.getWhen(fixedTimestamp + 340, "key1", "key2", fixedTimestamp + 200)
    ).to.deep.equal(50);
    let expected: string[] = ["key2(40)"];
    expect(db.scanByPrefix(fixedTimestamp + 350, "key1", "ke")).to.deep.equal(
      expected
    );
    db.set(fixedTimestamp + 352, "key1", "key2", 50);
    expected = ["key2(50)"];
    expect(db.scan(fixedTimestamp + 365, "key1")).to.deep.equal(expected);
  });

  it("Test level 4 case 03 simple operations with get 2", function () {
    this.timeout(400);
    db.set(fixedTimestamp + 100, "foo", "bar", 1);
    db.setWithTTL(fixedTimestamp + 120, "key", "key", 2, 1880);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 150, "foo", "bar", 1, 4, 200)
    ).to.be.true;
    db.setWithTTL(fixedTimestamp + 170, "key", "key", 2, 80);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 200, "bar", "baz", 4, 100, 1000)
    ).to.be.false;
    expect(!!db.scan(fixedTimestamp + 250, "key").length).to.be.false;
    expect(
      db.getWhen(fixedTimestamp + 270, "foo", "bar", fixedTimestamp + 260)
    ).to.deep.equal(4);
    expect(
      db.getWhen(fixedTimestamp + 280, "foo", "bar", fixedTimestamp + 140)
    ).to.deep.equal(1);
    expect(
      db.getWhen(fixedTimestamp + 290, "foo", "bar", fixedTimestamp + 160)
    ).to.deep.equal(4);
    db.setWithTTL(fixedTimestamp + 300, "boo", "text1", 3, 900);
    expect(
      db.getWhen(fixedTimestamp + 850, "key", "key", fixedTimestamp + 210)
    ).to.deep.equal(2);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 870, "key", "key", 2, 40, 90)
    ).to.be.false;
    db.setWithTTL(fixedTimestamp + 880, "foo", "bar", 4, 100);
    expect(db.get(fixedTimestamp + 900, "foo", "bar")).to.deep.equal(4);
    expect(!!db.scanByPrefix(fixedTimestamp + 920, "key", "b").length).to.be
      .false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 950, "foo", "bar", 1, 5, 100)
    ).to.be.false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 960, "foo", "bar", 4, 70, 100)
    ).to.be.true;
    let expected: string[] = ["bar(70)"];
    expect(db.scanByPrefix(fixedTimestamp + 980, "foo", "b")).to.deep.equal(
      expected
    );
    expect(
      db.getWhen(fixedTimestamp + 1040, "foo", "bar", fixedTimestamp + 955)
    ).to.deep.equal(4);
  });

  it("Test level 4 case 04 multiple objects with same key 1", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 30, "foo", "key1", 4, 70);
    db.setWithTTL(fixedTimestamp + 35, "foo", "key2", 30, 25);
    db.setWithTTL(fixedTimestamp + 40, "key1", "foo", 21, 60);
    db.setWithTTL(fixedTimestamp + 60, "foo", "key3", 3, 20);
    db.setWithTTL(fixedTimestamp + 112, "foo", "key2", 72, 8);
    db.setWithTTL(fixedTimestamp + 113, "foo", "kmp", 59, 20);
    expect(
      db.getWhen(fixedTimestamp + 115, "foo", "key2", fixedTimestamp + 35)
    ).to.deep.equal(30);
    expect(db.getWhen(fixedTimestamp + 116, "foo", "key2", fixedTimestamp + 80))
      .to.be.null;
    expect(db.get(fixedTimestamp + 118, "foo", "key2")).to.deep.equal(72);
    db.setWithTTL(fixedTimestamp + 120, "foo", "key1", 330, 30);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 125, "foo", "key2", 30, 115, 60)
    ).to.be.false;
    db.set(fixedTimestamp + 130, "foo", "key3", 1);
    db.set(fixedTimestamp + 132, "foo", "key1", 25);
    let expected: string[] = ["key1(25)", "key3(1)"];
    expect(db.scanByPrefix(fixedTimestamp + 140, "foo", "ke")).to.deep.equal(
      expected
    );
    expect(
      db.getWhen(fixedTimestamp + 145, "foo", "key2", fixedTimestamp + 119)
    ).to.deep.equal(72);
    expect(
      db.getWhen(fixedTimestamp + 150, "foo", "key1", fixedTimestamp + 149)
    ).to.deep.equal(25);
  });

  it("Test level 4 case 05 multiple objects with same key 2", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 10, "a", "b", 10, 90);
    expect(db.getWhen(fixedTimestamp + 13, "a", "b", fixedTimestamp + 8)).to.be
      .null;
    db.setWithTTL(fixedTimestamp + 15, "aaa", "bbb", 5, 75);
    db.setWithTTL(fixedTimestamp + 20, "a", "bb", 6, 60);
    db.setWithTTL(fixedTimestamp + 22, "aaa", "bb", 4, 30);
    db.setWithTTL(fixedTimestamp + 24, "a", "bc", 2, 26);
    let expected: string[] = ["b(10)", "bb(6)", "bc(2)"];
    expect(db.scanByPrefix(fixedTimestamp + 30, "a", "b")).to.deep.equal(
      expected
    );
    db.set(fixedTimestamp + 48, "a", "bcc", 8);
    expect(db.compareAndDelete(fixedTimestamp + 55, "a", "b", 10)).to.be.true;
    expect(db.compareAndSetWithTTL(fixedTimestamp + 56, "a", "bcc", 8, 10, 3))
      .to.be.true;
    expect(db.compareAndSet(fixedTimestamp + 57, "aaa", "bbb", 5, 4)).to.be
      .true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 58, "a", "bcc", 10, 20, 200)
    ).to.be.true;
    expect(
      db.getWhen(fixedTimestamp + 60, "a", "bcc", fixedTimestamp + 58)
    ).to.deep.equal(20);
    expect(
      db.getWhen(fixedTimestamp + 62, "a", "bcc", fixedTimestamp + 57)
    ).to.deep.equal(10);
    expect(db.get(fixedTimestamp + 65, "a", "b")).to.be.null;
    expected = ["bcc(20)"];
    expect(db.scanByPrefix(fixedTimestamp + 140, "a", "b")).to.deep.equal(
      expected
    );
    expect(!!db.scanByPrefix(fixedTimestamp + 160, "a", "bb").length).to.be
      .false;
    expect(
      db.getWhen(fixedTimestamp + 170, "aaa", "bbb", fixedTimestamp + 50)
    ).to.deep.equal(5);
    expect(
      db.getWhen(fixedTimestamp + 180, "a", "bcc", fixedTimestamp + 160)
    ).to.deep.equal(20);
    db.set(fixedTimestamp + 3000, "a", "b", 41);
    db.setWithTTL(fixedTimestamp + 3530, "a", "c", 100, 100);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 3540, "a", "c", 100, 200, 200)
    ).to.be.true;
    expect(
      db.getWhen(fixedTimestamp + 3550, "aaa", "bbb", fixedTimestamp + 58)
    ).to.deep.equal(4);
    expect(
      db.getWhen(fixedTimestamp + 3560, "a", "b", fixedTimestamp + 3523)
    ).to.deep.equal(41);
    expected = ["bbb(4)"];
    expect(db.scanByPrefix(fixedTimestamp + 3650, "aaa", "b")).to.deep.equal(
      expected
    );
  });

  it("Test level 4 case 06 random ordered operations", function () {
    this.timeout(400);
    expect(db.compareAndDelete(fixedTimestamp + 10, "key", "key", 0)).to.be
      .false;
    expect(!!db.scan(fixedTimestamp + 25, "key").length).to.be.false;
    expect(db.getWhen(fixedTimestamp + 30, "key", "key", 10)).to.be.null;
    db.setWithTTL(fixedTimestamp + 60, "key", "key", 4, 30);
    db.setWithTTL(fixedTimestamp + 70, "foo", "bar", 10, 131);
    expect(db.compareAndSet(fixedTimestamp + 80, "key", "key", 4, 5)).to.be
      .true;
    db.setWithTTL(fixedTimestamp + 120, "key", "key2", 30, 40);
    let expected: string[] = ["key(5)", "key2(30)"];
    expect(db.scanByPrefix(fixedTimestamp + 150, "key", "k")).to.deep.equal(
      expected
    );
    expect(db.compareAndDelete(fixedTimestamp + 160, "foo", "bar", 7)).to.be
      .false;
    expect(db.compareAndSet(fixedTimestamp + 165, "key", "key", 5, 60)).to.be
      .true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 168, "key", "key", 60, 30, 120)
    ).to.be.true;
    expected = ["key(30)"];
    expect(db.scan(fixedTimestamp + 200, "key")).to.deep.equal(expected);
    expect(
      db.getWhen(fixedTimestamp + 210, "key", "key", fixedTimestamp + 195)
    ).to.deep.equal(30);
    expect(
      db.getWhen(fixedTimestamp + 220, "key", "key", fixedTimestamp + 180)
    ).to.deep.equal(30);
    expect(db.get(fixedTimestamp + 230, "foo", "bar")).to.be.null;
  });

  it("Test level 4 case 07 mixed multiple operations 1", function () {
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
    expected = ["e(50)"];
    expect(db.scan(fixedTimestamp + 65, "a")).to.deep.equal(expected);
    db.setWithTTL(fixedTimestamp + 120, "a", "b", 30, 50);
    expect(!!db.scanByPrefix(fixedTimestamp + 200, "a", "b").length).to.be
      .false;
    expect(
      db.getWhen(fixedTimestamp + 202, "a", "c", fixedTimestamp + 20)
    ).to.deep.equal(2);
    expect(db.getWhen(fixedTimestamp + 204, "a", "b", fixedTimestamp + 170)).to
      .be.null;
    db.setWithTTL(fixedTimestamp + 205, "a", "b", 5, 70);
    db.setWithTTL(fixedTimestamp + 206, "a", "c", 5, 70);
    expected = ["b(5)", "c(5)", "e(50)"];
    expect(db.scan(fixedTimestamp + 250, "a")).to.deep.equal(expected);
    db.setWithTTL(fixedTimestamp + 270, "a", "b", 6, 20);
    expect(db.compareAndSetWithTTL(fixedTimestamp + 280, "a", "b", 6, 70, 50))
      .to.be.true;
    expect(
      db.getWhen(fixedTimestamp + 322, "a", "b", fixedTimestamp + 276)
    ).to.deep.equal(6);
    expect(
      db.getWhen(fixedTimestamp + 350, "a", "c", fixedTimestamp + 270)
    ).to.deep.equal(5);
    expect(db.getWhen(fixedTimestamp + 422, "a", "b", fixedTimestamp + 340)).to
      .be.null;
    expect(
      db.getWhen(fixedTimestamp + 522, "a", "b", fixedTimestamp + 300)
    ).to.deep.equal(70);
  });

  it("Test level 4 case 08 mixed multiple operations 2", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp, "a", "a", 200, 40);
    db.setWithTTL(fixedTimestamp + 10, "a", "A", 100, 45);
    let expected: string[] = ["a(200)"];
    expect(db.scanByPrefix(fixedTimestamp + 20, "a", "a")).to.deep.equal(
      expected
    );
    expect(db.compareAndSet(fixedTimestamp + 30, "a", "a", 100, 200)).to.be
      .false;
    expect(db.compareAndSetWithTTL(fixedTimestamp + 50, "a", "A", 100, 30, 20))
      .to.be.true;
    db.setWithTTL(fixedTimestamp + 60, "a", "A", 20, 2);
    expect(db.compareAndSetWithTTL(fixedTimestamp + 65, "a", "A", 20, 50, 5)).to
      .be.false;
    expect(!!db.scan(fixedTimestamp + 68, "a").length).to.be.false;
    expect(!!db.scan(fixedTimestamp + 70, "a").length).to.be.false;
    expect(db.get(fixedTimestamp + 72, "a", "A")).to.be.null;
    db.set(fixedTimestamp + 100, "A", "A", 3);
    expected = ["A(3)"];
    expect(db.scan(fixedTimestamp + 170, "A")).to.deep.equal(expected);
    expect(db.compareAndSet(fixedTimestamp + 181, "A", "A", 3, 7)).to.be.true;
    expect(!!db.scan(fixedTimestamp + 220, "a").length).to.be.false;
    expect(db.getWhen(fixedTimestamp + 300, "a", "A", fixedTimestamp + 65)).to
      .be.null;
    expect(db.getWhen(fixedTimestamp + 305, "a", "a", fixedTimestamp + 50)).to
      .be.null;
    expect(
      db.getWhen(fixedTimestamp + 310, "A", "A", fixedTimestamp + 182)
    ).to.deep.equal(7);
  });

  it("Test level 4 case 09 multiple deletes and resets", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 30, "foo", "bar", 1, 90);
    db.setWithTTL(fixedTimestamp + 40, "foo", "two", 2, 60);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 42, "foo", "two", 2, 3, 108)
    ).to.be.true;
    expect(db.compareAndSetWithTTL(fixedTimestamp + 50, "foo", "bar", 1, 4, 30))
      .to.be.true;
    expect(db.compareAndDelete(fixedTimestamp + 51, "foo", "bar", 4)).to.be
      .true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 52, "foo", "bar", 1, 5, 100)
    ).to.be.false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 92, "foo", "two", 4, 5, 100)
    ).to.be.false;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 100, "foo", "two", 3, 6, 70)
    ).to.be.true;
    db.set(fixedTimestamp + 120, "foo", "bar", 7);
    db.setWithTTL(fixedTimestamp + 130, "foo", "two", 6, 5);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 150, "foo", "bar", 7, 4, 40)
    ).to.be.true;
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 160, "foo", "two", 3, 4, 40)
    ).to.be.false;
    expect(!!db.scan(fixedTimestamp + 190, "foo").length).to.be.false;
    expect(!!db.scan(fixedTimestamp + 191, "foo").length).to.be.false;
    expect(
      db.getWhen(fixedTimestamp + 192, "foo", "two", fixedTimestamp + 97)
    ).to.deep.equal(3);
    expect(db.getWhen(fixedTimestamp + 200, "foo", "bar", fixedTimestamp + 55))
      .to.be.null;
    expect(
      db.getWhen(fixedTimestamp + 210, "foo", "bar", fixedTimestamp + 50)
    ).to.deep.equal(4);
    expect(db.getWhen(fixedTimestamp + 220, "foo", "two", fixedTimestamp + 150))
      .to.be.null;
  });

  it("Test level 4 case 10 resets and deletes with same keys", function () {
    this.timeout(400);
    db.setWithTTL(fixedTimestamp + 5, "key1", "field1", 1, 95);
    db.setWithTTL(fixedTimestamp + 6, "key1", "field2", 2, 44);
    db.setWithTTL(fixedTimestamp + 7, "key2", "field1", 3, 33);
    db.setWithTTL(fixedTimestamp + 8, "key3", "field1", 4, 82);
    db.setWithTTL(fixedTimestamp + 9, "key3", "field2", 5, 103);
    db.setWithTTL(fixedTimestamp + 10, "key3", "final", 6, 200);
    let expected: string[] = ["field1(4)", "field2(5)", "final(6)"];
    expect(db.scan(fixedTimestamp + 11, "key3")).to.deep.equal(expected);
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
    expected = ["field1(92)", "field2(5)"];
    expect(db.scanByPrefix(fixedTimestamp + 80, "key3", "fie")).to.deep.equal(
      expected
    );
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 82, "key1", "field2", 5, 7, 100)
    ).to.be.false;
    expect(db.compareAndDelete(fixedTimestamp + 85, "key3", "field2", 5)).to.be
      .true;
    db.setWithTTL(fixedTimestamp + 87, "key2", "field1", 8, 100);
    expect(
      db.compareAndSetWithTTL(fixedTimestamp + 100, "key4", "field1", 0, 50, 90)
    ).to.be.false;
    expect(!!db.scan(fixedTimestamp + 110, "key1").length).to.be.false;
    expect(
      db.getWhen(fixedTimestamp + 192, "key1", "field1", fixedTimestamp + 97)
    ).to.deep.equal(1);
    expect(
      db.getWhen(fixedTimestamp + 200, "key2", "field1", fixedTimestamp + 55)
    ).to.be.null;
    expect(
      db.getWhen(fixedTimestamp + 210, "key3", "field1", fixedTimestamp + 24)
    ).to.deep.equal(92);
    expect(
      db.getWhen(fixedTimestamp + 220, "key3", "field1", fixedTimestamp + 22)
    ).to.deep.equal(151);
    expect(
      db.getWhen(fixedTimestamp + 230, "key1", "field2", fixedTimestamp + 82)
    ).to.be.null;
  });
});

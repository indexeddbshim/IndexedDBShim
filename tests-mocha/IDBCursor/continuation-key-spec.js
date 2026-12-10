describe('Cursor and getAll continuation after a batch', function () {
    'use strict';

    // When a cursor (or `getAll`/`getAllKeys`/`getAllRecords`) needs a
    //   further batch of rows, it must resume from the stored key and primary
    //   key of the last row it returned.
    //
    //   - Some fractional numbers (e.g., `1764688573.503`) re-encode one step
    //     lower after a decode, so the re-encoded key re-admits the last row.
    //   - Stored strings are escaped (`^` -> `^^`), so the unescaped encoding
    //     of a key that contains `^` does not match them.
    //   - On a non-unique index, the key without the primary key skips rows
    //     that share the key of the last row of a batch.
    //
    //   `cursor.delete()` and `cursor.update()` likewise act on the row under
    //   the stored primary key of the cursor's current row.

    // Each of these re-encodes one step lower after a decode.
    const lossyA = 1764688571.503;
    const lossyB = 1764688572.503;
    const lossyC = 1764688573.503;
    const exactA = 1764688571.25;
    const exactB = 1764688572.5;

    let originalPackSize;
    beforeEach(function () {
        originalPackSize = shimIndexedDB.__getConfig('cursorPreloadPackSize');
    });
    afterEach(function () {
        shimIndexedDB.__setConfig({cursorPreloadPackSize: originalPackSize});
    });

    /**
     * @param {number} size
     * @returns {void}
     */
    function setPackSize (size) {
        shimIndexedDB.__setConfig({cursorPreloadPackSize: size});
    }

    /**
     * @param {IDBRequest} req
     * @returns {Promise<AnyValue>}
     */
    function promisify (req) {
        // eslint-disable-next-line promise/avoid-new -- Adapt the request event API.
        return new Promise(function (resolve, reject) {
            req.onsuccess = function () {
                resolve(req.result);
            };
            req.onerror = function () {
                reject(req.error);
            };
        });
    }

    /**
     * Opens a new database with an `items` store (key path `id`) and the
     *   given indexes, then adds the records. With `outOfLine`, the store
     *   has no key path and each record is a `{key, value}` pair.
     * @param {{
     *   outOfLine?: boolean,
     *   indexes?: {name: string, keyPath: string, multiEntry?: boolean}[]
     * }} schema
     * @param {object[]} records
     * @returns {Promise<IDBDatabase>}
     */
    function setup (schema, records) {
        // eslint-disable-next-line promise/avoid-new -- Adapt the request event API.
        return new Promise(function (resolve, reject) {
            util.generateDatabaseName(function (nameErr, dbName) {
                if (nameErr) {
                    reject(nameErr);
                    return;
                }
                const open = env.indexedDB.open(dbName, 1);
                open.onupgradeneeded = function () {
                    const store = open.result.createObjectStore(
                        'items', schema.outOfLine ? undefined : {keyPath: 'id'}
                    );
                    (schema.indexes || []).forEach(function ({name, keyPath, multiEntry}) {
                        store.createIndex(name, keyPath, {multiEntry: Boolean(multiEntry)});
                    });
                };
                open.onerror = open.onblocked = function () {
                    reject(open.error || new Error('Could not open db'));
                };
                open.onsuccess = function () {
                    const db = open.result;
                    const tx = db.transaction('items', 'readwrite');
                    const store = tx.objectStore('items');
                    records.forEach(function (record) {
                        if (schema.outOfLine) {
                            store.add(record.value, record.key);
                        } else {
                            store.add(record);
                        }
                    });
                    tx.oncomplete = function () {
                        resolve(db);
                    };
                    tx.onerror = function () {
                        reject(tx.error || new Error('Could not populate store'));
                    };
                };
            });
        });
    }

    /**
     * @param {IDBDatabase} db
     * @param {string} [indexName]
     * @returns {IDBObjectStore|IDBIndex}
     */
    function getSource (db, indexName) {
        const store = db.transaction('items', 'readonly').objectStore('items');
        return indexName ? store.index(indexName) : store;
    }

    /**
     * Walks a cursor and collects the primary keys (or the values). Each
     *   row moves on with `continue()`, with `advance(step)`, or with `move`,
     *   which gets the cursor and the number of rows collected so far. Stops
     *   with an error after `limit` rows, so a cursor that never ends fails
     *   the test instead of timing it out.
     * @param {IDBObjectStore|IDBIndex} source
     * @param {{
     *   direction?: IDBCursorDirection,
     *   query?: AnyValue,
     *   limit: number,
     *   step?: number,
     *   move?: (cursor: IDBCursorWithValue, count: number) => void,
     *   collect?: "primaryKey"|"value"
     * }} options
     * @returns {Promise<AnyValue[]>}
     */
    function walkCursor (source, {direction, query, limit, step, move, collect = 'primaryKey'}) {
        // eslint-disable-next-line promise/avoid-new -- Adapt the request event API.
        return new Promise(function (resolve, reject) {
            const collected = [];
            const req = source.openCursor(query, direction);
            req.onsuccess = function () {
                const cursor = req.result;
                if (!cursor) {
                    resolve(collected);
                    return;
                }
                collected.push(cursor[collect]);
                if (collected.length > limit) {
                    reject(new Error('Cursor did not end after ' + limit + ' rows; got ' + JSON.stringify(collected.slice(0, 20))));
                    return;
                }
                if (move) {
                    move(cursor, collected.length);
                } else if (step) {
                    cursor.advance(step);
                } else {
                    cursor.continue();
                }
            };
            req.onerror = function () {
                reject(req.error);
            };
        });
    }

    /**
     * Walks a cursor with `continue()` to the row at `position` (from 0),
     *   calls `act` with the cursor there, and waits for the transaction to
     *   complete.
     * @param {IDBDatabase} db
     * @param {number} position
     * @param {(cursor: IDBCursorWithValue) => void} act
     * @returns {Promise<void>}
     */
    function actOnRow (db, position, act) {
        // eslint-disable-next-line promise/avoid-new -- Adapt the request event API.
        return new Promise(function (resolve, reject) {
            const tx = db.transaction('items', 'readwrite');
            const req = tx.objectStore('items').openCursor();
            let row = 0;
            req.onsuccess = function () {
                const cursor = req.result;
                if (row < position) {
                    row++;
                    cursor.continue();
                    return;
                }
                try {
                    act(cursor);
                } catch (err) {
                    reject(err);
                }
            };
            tx.oncomplete = function () {
                resolve();
            };
            tx.onerror = tx.onabort = function () {
                reject(tx.error || new Error('Transaction did not complete'));
            };
        });
    }

    /**
     * @param {number} count
     * @param {(i: number) => object} make
     * @returns {object[]}
     */
    function makeRecords (count, make) {
        return Array.from({length: count}, (_, i) => make(i));
    }

    describe('fractional number index keys', function () {
        const records = [
            {id: 1, ts: exactA},
            {id: 2, ts: exactB},
            {id: 3, ts: lossyC}
        ];
        const indexes = [{name: 'ts', keyPath: 'ts'}];

        it('getAll(null, count) returns 1 row for 1 stored row', async function () {
            const db = await setup({indexes}, [{id: 1, ts: lossyC}]);
            const result = await promisify(getSource(db, 'ts').getAll(null, 100));
            expect(result.map((r) => r.id)).to.deep.equal([1]);
            db.close();
        });

        it('getAll(null, count) returns each row once', async function () {
            const db = await setup({indexes}, records);
            const result = await promisify(getSource(db, 'ts').getAll(null, 100));
            expect(result.map((r) => r.id)).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('getAllKeys(null, count) returns each primary key once', async function () {
            const db = await setup({indexes}, records);
            const result = await promisify(getSource(db, 'ts').getAllKeys(null, 100));
            expect(result).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('getAllRecords({count}) returns each record once', async function () {
            const db = await setup({indexes}, records);
            const result = await promisify(getSource(db, 'ts').getAllRecords({count: 100}));
            expect(result.map((r) => r.primaryKey)).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('getAll() with no count ends', async function () {
            // A small batch size makes the read need a second query,
            //   which then must not re-admit the last row.
            setPackSize(2);
            const db = await setup({indexes}, records);
            const result = await promisify(getSource(db, 'ts').getAll());
            expect(result.map((r) => r.id)).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('getAll({direction: "prev"}) returns each row once', async function () {
            const db = await setup({indexes}, [
                {id: 1, ts: lossyA},
                {id: 2, ts: exactB},
                {id: 3, ts: lossyC}
            ]);
            const result = await promisify(getSource(db, 'ts').getAll({direction: 'prev', count: 100}));
            expect(result.map((r) => r.id)).to.deep.equal([3, 2, 1]);
            db.close();
        });

        it('openCursor() with continue() ends', async function () {
            const db = await setup({indexes}, records);
            const result = await walkCursor(getSource(db, 'ts'), {limit: 10});
            expect(result).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('openCursor("prev") with continue() ends', async function () {
            const db = await setup({indexes}, [
                {id: 1, ts: lossyA},
                {id: 2, ts: exactB},
                {id: 3, ts: lossyC}
            ]);
            const result = await walkCursor(getSource(db, 'ts'), {direction: 'prev', limit: 10});
            expect(result).to.deep.equal([3, 2, 1]);
            db.close();
        });

        it('openCursor() with advance() ends', async function () {
            const db = await setup({indexes}, [
                {id: 1, ts: lossyA},
                {id: 2, ts: lossyB},
                {id: 3, ts: lossyC},
                {id: 4, ts: lossyC + 1}
            ]);
            const result = await walkCursor(getSource(db, 'ts'), {step: 2, limit: 10});
            expect(result).to.deep.equal([1, 3]);
            db.close();
        });

        it('openCursor("nextunique") skips a repeated key', async function () {
            setPackSize(1);
            const db = await setup({indexes}, [
                {id: 1, ts: lossyA},
                {id: 2, ts: lossyA},
                {id: 3, ts: lossyC},
                {id: 4, ts: lossyC}
            ]);
            const result = await walkCursor(getSource(db, 'ts'), {direction: 'nextunique', limit: 10});
            expect(result).to.deep.equal([1, 3]);
            db.close();
        });

        it('getAll({direction: "nextunique"}) skips a repeated key', async function () {
            const db = await setup({indexes}, [
                {id: 1, ts: lossyA},
                {id: 2, ts: lossyA},
                {id: 3, ts: lossyC},
                {id: 4, ts: lossyC}
            ]);
            const result = await promisify(getSource(db, 'ts').getAll({direction: 'nextunique'}));
            expect(result.map((r) => r.id)).to.deep.equal([1, 3]);
            db.close();
        });

        it('a multiEntry index walks across batches', async function () {
            setPackSize(1);
            const db = await setup({indexes: [{name: 'tags', keyPath: 'tags', multiEntry: true}]}, [
                {id: 1, tags: [lossyA]},
                {id: 2, tags: [lossyB]},
                {id: 3, tags: [lossyC]}
            ]);
            const cursorResult = await walkCursor(getSource(db, 'tags'), {limit: 10});
            expect(cursorResult).to.deep.equal([1, 2, 3]);
            const getAllResult = await promisify(getSource(db, 'tags').getAllKeys());
            expect(getAllResult).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('a multiEntry index walks across batches with several lossy and "^" values per record', async function () {
            setPackSize(1);
            const db = await setup({indexes: [{name: 'tags', keyPath: 'tags', multiEntry: true}]}, [
                {id: 1, tags: ['a^b', lossyA]},
                {id: 2, tags: ['a^c', lossyB]},
                {id: 3, tags: ['a^d', lossyC]}
            ]);
            const cursorResult = await walkCursor(getSource(db, 'tags'), {limit: 20});
            // Ordered by value (numbers before strings), then primary key,
            //   even though each record has values at two positions.
            expect(cursorResult).to.deep.equal([1, 2, 3, 1, 2, 3]);
            const getAllResult = await promisify(getSource(db, 'tags').getAllKeys());
            expect(getAllResult).to.deep.equal([1, 2, 3, 1, 2, 3]);
            const prevResult = await walkCursor(getSource(db, 'tags'), {direction: 'prev', limit: 20});
            expect(prevResult).to.deep.equal([3, 2, 1, 3, 2, 1]);
            db.close();
        });

        it('a multiEntry index ends when records share a lossy value', async function () {
            setPackSize(1);
            const db = await setup({indexes: [{name: 'tags', keyPath: 'tags', multiEntry: true}]}, [
                {id: 1, tags: [lossyA, lossyC]},
                {id: 2, tags: [lossyC]}
            ]);
            const getAllResult = await promisify(getSource(db, 'tags').getAllKeys(null, 10));
            expect(getAllResult).to.deep.equal([1, 1, 2]);
            db.close();
        });
    });

    describe('fractional number primary keys', function () {
        const records = [
            {id: lossyA, name: 'a'},
            {id: lossyB, name: 'b'},
            {id: lossyC, name: 'c'}
        ];

        // `Key.decode` does not return these numbers exactly, so these tests
        //   check the values of the records rather than their keys.

        it('store getAll() with no count ends', async function () {
            setPackSize(2);
            const db = await setup({}, records);
            const result = await promisify(getSource(db).getAll());
            expect(result.map((r) => r.name)).to.deep.equal(['a', 'b', 'c']);
            db.close();
        });

        it('store openCursor() with continue() ends', async function () {
            const db = await setup({}, records);
            const result = await walkCursor(getSource(db), {limit: 10, collect: 'value'});
            expect(result.map((r) => r.name)).to.deep.equal(['a', 'b', 'c']);
            db.close();
        });

        it('index openCursor() walks rows that share a key', async function () {
            // The continuation compares (key, primaryKey) here, so the
            //   primary key must also be the stored one.
            setPackSize(1);
            const db = await setup(
                {indexes: [{name: 'group', keyPath: 'group'}]},
                records.map((r) => ({...r, group: 1}))
            );
            const result = await walkCursor(getSource(db, 'group'), {limit: 10, collect: 'value'});
            expect(result.map((r) => r.name)).to.deep.equal(['a', 'b', 'c']);
            db.close();
        });
    });

    describe('string keys containing "^"', function () {
        const records = [
            {id: 'a^b'},
            {id: 'a^c'},
            {id: 'a^d'}
        ];

        it('index openCursor() returns each row', async function () {
            setPackSize(1);
            const db = await setup({indexes: [{name: 'name', keyPath: 'name'}]}, [
                {id: 1, name: 'a^b'},
                {id: 2, name: 'a^c'},
                {id: 3, name: 'a^d'}
            ]);
            const result = await walkCursor(getSource(db, 'name'), {limit: 10});
            expect(result).to.deep.equal([1, 2, 3]);
            db.close();
        });

        it('store openCursor() returns each row', async function () {
            setPackSize(1);
            const db = await setup({}, records);
            const result = await walkCursor(getSource(db), {limit: 10});
            expect(result).to.deep.equal(['a^b', 'a^c', 'a^d']);
            db.close();
        });

        it('store getAllKeys() across batches returns each key', async function () {
            setPackSize(1);
            const db = await setup({}, records);
            const result = await promisify(getSource(db).getAllKeys());
            expect(result).to.deep.equal(['a^b', 'a^c', 'a^d']);
            db.close();
        });

        it('store continue(key) reaches the key', async function () {
            setPackSize(1);
            const db = await setup({}, records);
            const result = await walkCursor(getSource(db), {
                limit: 10,
                move (cursor, count) {
                    if (count === 1) {
                        cursor.continue('a^c');
                    } else {
                        cursor.continue();
                    }
                }
            });
            expect(result).to.deep.equal(['a^b', 'a^c', 'a^d']);
            db.close();
        });

        it('index continuePrimaryKey(key, primaryKey) reaches the row', async function () {
            setPackSize(1);
            const db = await setup({indexes: [{name: 'name', keyPath: 'name'}]}, [
                {id: 'p^1', name: 'a^b'},
                {id: 'p^2', name: 'a^b'},
                {id: 'p^3', name: 'a^c'}
            ]);
            const targets = [['a^b', 'p^2'], ['a^c', 'p^3']];
            const result = await walkCursor(getSource(db, 'name'), {
                limit: 10,
                move (cursor, count) {
                    const target = targets[count - 1];
                    if (target) {
                        cursor.continuePrimaryKey(...target);
                    } else {
                        cursor.continue();
                    }
                }
            });
            expect(result).to.deep.equal(['p^1', 'p^2', 'p^3']);
            db.close();
        });
    });

    describe('rows that share a key across a batch boundary', function () {
        const indexes = [{name: 'group', keyPath: 'group'}];

        it('getAll() returns every row that shares 1 key', async function () {
            setPackSize(2);
            const db = await setup({indexes}, makeRecords(5, (i) => ({id: i + 1, group: 1})));
            const result = await promisify(getSource(db, 'group').getAll());
            expect(result.map((r) => r.id)).to.deep.equal([1, 2, 3, 4, 5]);
            db.close();
        });

        it('getAll(IDBKeyRange.only(key)) returns every row that shares the key', async function () {
            setPackSize(2);
            const db = await setup({indexes}, makeRecords(5, (i) => ({id: i + 1, group: 1})));
            const result = await promisify(getSource(db, 'group').getAll(IDBKeyRange.only(1)));
            expect(result.map((r) => r.id)).to.deep.equal([1, 2, 3, 4, 5]);
            db.close();
        });

        it('getAllKeys() keeps a row that ties with the last row of a batch', async function () {
            setPackSize(2);
            const db = await setup({indexes}, [
                {id: 1, group: 1},
                {id: 2, group: 2},
                {id: 3, group: 2},
                {id: 4, group: 3}
            ]);
            const result = await promisify(getSource(db, 'group').getAllKeys());
            expect(result).to.deep.equal([1, 2, 3, 4]);
            db.close();
        });

        it('getAll({direction: "prev"}) returns every row that shares 1 key', async function () {
            setPackSize(2);
            const db = await setup({indexes}, makeRecords(5, (i) => ({id: i + 1, group: 1})));
            const result = await promisify(getSource(db, 'group').getAll({direction: 'prev'}));
            expect(result.map((r) => r.id)).to.deep.equal([5, 4, 3, 2, 1]);
            db.close();
        });

        it('advance() counts each row that shares a key', async function () {
            const db = await setup({indexes}, makeRecords(9, (i) => ({id: i + 1, group: Math.floor(i / 3)})));
            const result = await walkCursor(getSource(db, 'group'), {limit: 20, step: 3});
            expect(result).to.deep.equal([1, 4, 7]);
            db.close();
        });

        it('getAll({direction: "nextunique"}) returns 1 row for each key', async function () {
            setPackSize(2);
            const db = await setup({indexes}, [
                {id: 1, group: 1},
                {id: 2, group: 1},
                {id: 3, group: 1},
                {id: 4, group: 2},
                {id: 5, group: 2}
            ]);
            const result = await promisify(getSource(db, 'group').getAll({direction: 'nextunique'}));
            expect(result.map((r) => r.id)).to.deep.equal([1, 4]);
            db.close();
        });

        it('getAll({direction: "prevunique"}) returns 1 row for each key', async function () {
            setPackSize(2);
            const db = await setup({indexes}, [
                {id: 1, group: 1},
                {id: 2, group: 1},
                {id: 3, group: 1},
                {id: 4, group: 2},
                {id: 5, group: 2}
            ]);
            const result = await promisify(getSource(db, 'group').getAll({direction: 'prevunique'}));
            expect(result.map((r) => r.id)).to.deep.equal([4, 1]);
            db.close();
        });
    });

    describe('delete() and update() on the current row', function () {
        const lossyRecords = [
            {id: lossyA, name: 'a'},
            {id: lossyB, name: 'b'},
            {id: lossyC, name: 'c'}
        ];

        // As above, the tests on fractional number primary keys check the
        //   values of the records rather than their keys.

        it('delete() deletes the current row, not the first row', async function () {
            const db = await setup({}, makeRecords(4, (i) => ({id: i + 1})));
            await actOnRow(db, 2, (cursor) => {
                cursor.delete();
            });
            const result = await promisify(getSource(db).getAllKeys());
            expect(result).to.deep.equal([1, 2, 4]);
            db.close();
        });

        it('delete() deletes a row with a fractional number primary key', async function () {
            const db = await setup({}, lossyRecords);
            await actOnRow(db, 1, (cursor) => {
                cursor.delete();
            });
            const result = await promisify(getSource(db).getAll());
            expect(result.map((r) => r.name)).to.deep.equal(['a', 'c']);
            db.close();
        });

        it('delete() deletes a row with a "^" primary key', async function () {
            const db = await setup({}, [{id: 'a^b'}, {id: 'a^c'}, {id: 'a^d'}]);
            await actOnRow(db, 1, (cursor) => {
                cursor.delete();
            });
            const result = await promisify(getSource(db).getAllKeys());
            expect(result).to.deep.equal(['a^b', 'a^d']);
            db.close();
        });

        it('update() replaces a row with a fractional number in-line key', async function () {
            const db = await setup({}, lossyRecords);
            await actOnRow(db, 2, (cursor) => {
                cursor.update({id: lossyC, name: 'c2'});
            });
            const result = await promisify(getSource(db).getAll());
            expect(result.map((r) => r.name)).to.deep.equal(['a', 'b', 'c2']);
            db.close();
        });

        it('update() replaces a row with a fractional number out-of-line key', async function () {
            const db = await setup({outOfLine: true}, lossyRecords.map(({id, name}) => {
                return {key: id, value: {name}};
            }));
            await actOnRow(db, 2, (cursor) => {
                cursor.update({name: 'c2'});
            });
            const result = await promisify(getSource(db).getAll());
            expect(result.map((r) => r.name)).to.deep.equal(['a', 'b', 'c2']);
            db.close();
        });

        it('update() replaces a row with a "^" in-line key', async function () {
            const db = await setup({}, [{id: 'a^b', n: 1}, {id: 'a^c', n: 2}]);
            await actOnRow(db, 1, (cursor) => {
                cursor.update({id: 'a^c', n: 3});
            });
            const result = await promisify(getSource(db).getAll());
            expect(result).to.deep.equal([{id: 'a^b', n: 1}, {id: 'a^c', n: 3}]);
            db.close();
        });

        it('update() rejects a value with another in-line key', async function () {
            const db = await setup({}, lossyRecords);
            let caught;
            try {
                await actOnRow(db, 2, (cursor) => {
                    cursor.update({id: lossyB, name: 'c2'});
                });
            } catch (err) {
                caught = err;
            }
            expect(caught.name).to.equal('DataError');
            db.close();
        });
    });
});

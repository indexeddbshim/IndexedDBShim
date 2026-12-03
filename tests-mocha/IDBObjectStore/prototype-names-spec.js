describe('Object.prototype property names as store/index names', function () {
    'use strict';

    let indexedDB;
    beforeEach(function () {
        ({indexedDB} = env);
    });

    ['__proto__', 'constructor', 'toString'].forEach(function (name) {
        it(`should support stores and (unique and multiEntry) indexes named "${name}"`, function (done) {
            util.generateDatabaseName(function (err, dbName) {
                if (err) {
                    expect(function () { throw err; }).to.not.throw(Error);
                    done();
                    return;
                }
                const open = indexedDB.open(dbName, 1);
                open.onerror = open.onblocked = done;

                open.onupgradeneeded = function (event) {
                    const db = event.target.result;
                    const store = db.createObjectStore(name, {keyPath: 'id'});
                    // Not-yet-created indexes must not be found via the prototype
                    expect(() => {
                        store.index(name);
                    }).to.throw(DOMException).with.property('name', 'NotFoundError');
                    expect(() => {
                        store.deleteIndex(name);
                    }).to.throw(DOMException).with.property('name', 'NotFoundError');

                    store.createIndex(name, 'tags', {multiEntry: true});
                    store.createIndex('unique-' + name, 'u', {unique: true});
                    expect(store.index(name).name).to.equal(name);
                    store.put({id: 1, tags: ['a', 'b', 'a'], u: 'x'});
                    store.put({id: 2, tags: ['b'], u: 'y'});
                };

                open.onsuccess = function () {
                    const db = open.result;
                    const tx = db.transaction(name, 'readonly');
                    const store = tx.objectStore(name);
                    const index = store.index(name);
                    const seen = [];
                    const cursorReq = index.openCursor();
                    cursorReq.onsuccess = function () {
                        const cursor = cursorReq.result;
                        if (cursor) {
                            seen.push([cursor.key, cursor.primaryKey]);
                            cursor.continue();
                            return;
                        }
                        expect(seen).to.deep.equal([['a', 1], ['b', 1], ['b', 2]]);
                        db.close();
                        done();
                    };
                };
            });
        });
    });
});

describe('IDBDatabase.close', function () {
    'use strict';

    it('should return void', function (done) {
        util.createDatabase('inline', function (err, db) {
            if (err) {
                expect(function () { throw err; }).to.not.throw(Error);
                done();
                return;
            }
            const result = db.close();
            expect(result).to.be.undefined;
            done();
        });
    });

    it('should wait for a transaction to complete first', function (done) {
        util.createDatabase('out-of-line-generated', function (err, db) {
            if (err) {
                expect(function () { throw err; }).to.not.throw(Error);
                done();
                return;
            }
            const tx = db.transaction('out-of-line-generated', 'readwrite');
            tx.onerror = function (event) {
                done(event.target.error);
            };

            db.close();

            const store = tx.objectStore('out-of-line-generated');
            const put = store.put({foo: 'bar'});
            put.onsuccess = sinon.spy();

            tx.oncomplete = function () {
                sinon.assert.calledOnce(put.onsuccess);

                done();
            };
        });
    });

    it('should not unblock a pending deleteDatabase until active transactions finish', function (done) {
        util.createDatabase('out-of-line-generated', function (err, db) {
            if (err) {
                expect(function () { throw err; }).to.not.throw(Error);
                done();
                return;
            }
            const events = [];
            const tx = db.transaction('out-of-line-generated', 'readwrite');
            tx.onerror = function (event) {
                done(event.target.error);
            };
            const store = tx.objectStore('out-of-line-generated');
            // Chain multiple requests so the transaction remains active across turns
            // while deleteDatabase runs its blocked check.
            const put1 = store.put({foo: 'bar'});
            put1.onsuccess = function () {
                store.put({foo: 'baz'});
            };

            db.close();

            const del = env.indexedDB.deleteDatabase(db.name);
            del.onerror = function (event) {
                done(event.target.error || new Error('deleteDatabase failed'));
            };
            tx.oncomplete = function () {
                events.push('tx-complete');
            };
            del.onsuccess = function () {
                events.push('delete-success');
                expect(events).to.deep.equal(['tx-complete', 'delete-success']);
                done();
            };
        });
    });

    it('should not unblock a pending deleteDatabase until the upgrade transaction finishes after close() in upgradeneeded', function (done) {
        const name = 'close-in-upgrade-' + Date.now();
        const events = [];
        const open = env.indexedDB.open(name, 1);
        open.onupgradeneeded = function (e) {
            const db = e.target.result;
            const tx = e.target.transaction;
            db.createObjectStore('s').put('a', 1);
            tx.oncomplete = function () {
                events.push('upgrade-tx-complete');
            };
            db.close();
            const del = env.indexedDB.deleteDatabase(name);
            del.onerror = function (event) {
                done(event.target.error || new Error('deleteDatabase failed'));
            };
            del.onsuccess = function () {
                events.push('delete-success');
                expect(events).to.include('upgrade-tx-complete');
                expect(events.indexOf('upgrade-tx-complete')).to.be.below(events.indexOf('delete-success'));
                done();
            };
        };
        open.onerror = function (e) {
            expect(e.target.error.name).to.equal('AbortError');
        };
    });

    it('should do nothing if the database is already closed', function (done) {
        util.createDatabase('out-of-line-generated', function (err, db) {
            if (err) {
                expect(function () { throw err; }).to.not.throw(Error);
                done();
                return;
            }
            db.close();

            setTimeout(function () {
                db.close();
                done();
            }, 50);
        });
    });

    it('should do nothing if called multiple times', function (done) {
        util.createDatabase('out-of-line-generated', function (err, db) {
            if (err) {
                expect(function () { throw err; }).to.not.throw(Error);
                done();
                return;
            }
            db.close();
            db.close();
            db.close();
            db.close();
            done();
        });
    });

    it('should ignore any parameters', function (done) {
        util.createDatabase(function (err, db) {
            if (err) {
                expect(function () { throw err; }).to.not.throw(Error);
                done();
                return;
            }
            db.close('foobar');
            db.close({foo: 'bar'});
            db.close(db);
            db.close(null);
            done();
        });
    });
});

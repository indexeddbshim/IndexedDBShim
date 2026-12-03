import {EventTargetFactory} from 'eventtargeter';
import SyncPromise from 'sync-promise-expanded';
import {createEvent} from './Event.js';
import {logError, findError, webSQLErrback, createDOMException} from './DOMException.js';
import {IDBRequest} from './IDBRequest.js';
import * as util from './util.js';
import IDBObjectStore from './IDBObjectStore.js';
import CFG from './CFG.js';

let uniqueID = 0;
const activeTransactions = new Set();
const listeners = ['onabort', 'oncomplete', 'onerror'];
const readonlyProperties = ['objectStoreNames', 'mode', 'durability', 'db', 'error'];

/**
 * @typedef {number} Integer
 */

/**
 * @typedef {{
 *   op: SQLCallback,
 *   args: unknown[],
 *   req: import('./IDBRequest.js').IDBRequestFull|null
 * }} RequestInfo
 */

/**
 * @typedef {EventTarget & {
 *   mode: "readonly"|"readwrite"|"versionchange",
 *   durability: "default"|"strict"|"relaxed",
 *   db: import('./IDBDatabase.js').IDBDatabaseFull,
 *   on__abort: () => void,
 *   on__complete: () => void,
 *   on__beforecomplete: (ev: Event & {
 *     complete: () => void
 *   }) => void,
 *   on__preabort: () => void,
 *   __abortTransaction: (err: Error|DOMException|null) => void,
 *   __executeRequests: () => void,
 *   __tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default,
 *   __id: Integer,
 *   __active: boolean,
 *   __handlerActive: boolean,
 *   __running: boolean,
 *   __errored: boolean,
 *   __committed: boolean,
 *   __requests: RequestInfo[],
 *   __db: import('./IDBDatabase.js').IDBDatabaseFull,
 *   __mode: string,
 *   __durability: string,
 *   __error: null|DOMException|Error,
 *   __objectStoreNames: import('./DOMStringList.js').DOMStringListFull,
 *   __storeHandles: {
 *     [key: string]: import('./IDBObjectStore.js').IDBObjectStoreFull
 *   },
 *   __requestsFinished: boolean,
 *   __transFinishedCb: (err: boolean, cb: ((bool?: boolean) => void)) => void,
 *   __callTransFinishedCb: (err: boolean, cb: ((bool?: boolean) => void)) => void,
 *   __usesStandardDriver: () => boolean,
 *   __transactionEndCallback: (() => void)|undefined,
 *   __transactionFinished: boolean,
 *   __completed: boolean,
 *   __transFinishedCbFired: boolean,
 *   __internal: boolean,
 *   __abortFinished: boolean,
 *   __createRequest: (
 *     source: import('./IDBDatabase.js').IDBDatabaseFull|
 *       import('./IDBObjectStore.js').IDBObjectStoreFull|
 *       import('./IDBIndex.js').IDBIndexFull|
 *       import('./IDBCursor.js').IDBCursorFull
 *   ) => import('./IDBRequest.js').IDBRequestFull,
 *   __pushToQueue: (
 *     request: import('./IDBRequest.js').IDBRequestFull|null,
 *     callback: SQLCallback,
 *     args?: unknown[]
 *   ) => void,
 *   __assertActive: () => void,
 *   commit: () => void,
 *   __addNonRequestToTransactionQueue: (
 *     callback: SQLCallback,
 *     args?: unknown[]
 *   ) => void
 *   __addToTransactionQueue: (
 *     callback: SQLCallback,
 *     args: unknown[]|undefined,
 *     source: import('./IDBDatabase.js').IDBDatabaseFull|
 *       import('./IDBObjectStore.js').IDBObjectStoreFull|
 *       import('./IDBIndex.js').IDBIndexFull|
 *       import('./IDBCursor.js').IDBCursorFull
 *   ) => import('./IDBRequest.js').IDBRequestFull
 *   __assertWritable: () => void,
 * }} IDBTransactionFull
 */

/**
 * @param {IDBTransactionFull} tx
 * @returns {void}
 */
function releaseFinishedTransaction (tx) {
    const pos = tx.db.__transactions.indexOf(tx);
    if (pos !== -1) {
        tx.db.__transactions.splice(pos, 1);
    }
    if (tx.db.__closePending) {
        tx.db.close();
    }
    tx.__transactionEndCallback = undefined;
    tx.__requests = [];
}

/**
 * The IndexedDB Transaction.
 * @see https://dvcs.w3.org/hg/IndexedDB/raw-file/tip/Overview.html#idl-def-IDBTransaction
 * @class
 * @throws {TypeError}
 */
function IDBTransaction () {
    throw new TypeError('Illegal constructor');
}
const IDBTransactionAlias = IDBTransaction;
/**
 * @param {import('./IDBDatabase.js').IDBDatabaseFull} db
 * @param {import('./DOMStringList.js').DOMStringListFull} storeNames
 * @param {string} mode
 * @param {string} [durability]
 * @returns {IDBTransactionFull}
 */
IDBTransaction.__createInstance = function (db, storeNames, mode, durability = 'default') {
    /**
     * @class
     * @this {IDBTransactionFull}
     */
    function IDBTransaction () {
        const me = this;
        // @ts-expect-error It's ok
        me[Symbol.toStringTag] = 'IDBTransaction';
        util.defineReadonlyProperties(me, readonlyProperties);
        // eslint-disable-next-line unicorn/no-top-level-assignment-in-function -- Debugging only
        me.__id = ++uniqueID; // for debugging simultaneous transactions
        me.__active = true;
        // Tracks the spec's "active" flag for the purpose of validating new
        //   requests/`commit()`: true only during the initial synchronous
        //   script that created the transaction and during each dispatched
        //   request's synchronous `success`/`error` handler. Deliberately
        //   kept separate from `__active` above, which additionally (and
        //   permanently, once false) signals that request-queue processing
        //   has stopped -- `executeNextRequest` relies on that to know
        //   whether it's still safe to finish the transaction normally.
        me.__handlerActive = true;
        me.__running = false;
        me.__errored = false;
        me.__committed = false;
        me.__requests = [];
        me.__objectStoreNames = storeNames;
        me.__mode = mode;
        me.__durability = durability;
        me.__db = db;
        activeTransactions.add(me);
        me.__error = null;
        // @ts-expect-error Part of `ShimEventTarget`
        me.__setOptions({
            legacyOutputDidListenersThrowFlag: true // Event hook for IndexedB
        });

        readonlyProperties.forEach((readonlyProp) => {
            Object.defineProperty(this, readonlyProp, {
                configurable: true
            });
        });
        util.defineListenerProperties(this, listeners);
        me.__storeHandles = Object.create(null);

        // Kick off the transaction as soon as all synchronous code is done
        setTimeout(() => { me.__executeRequests(); }, 0);
    }
    IDBTransaction.prototype = IDBTransactionAlias.prototype;

    // @ts-expect-error It's ok
    return new IDBTransaction();
};

// @ts-expect-error It's ok
IDBTransaction.prototype = EventTargetFactory.createInstance({
    defaultSync: true,
    // Ensure EventTarget preserves our properties
    extraProperties: ['complete']
});

/**
 *
 * @param {boolean} err
 * @param {(bool: boolean) => void} cb
 * @returns {void}
 */
IDBTransaction.prototype.__transFinishedCb = function (err, cb) {
    cb(Boolean(err));
};

/**
 * A standard (3-argument) `transaction()`/`readTransaction()` implementation
 *   (browser WebSQL, `cordova-plugin-sqlite-2`, etc.) never invokes the
 *   non-standard 4th callback that installs the real `__transFinishedCb`,
 *   and finalizes its own underlying SQL transaction synchronously, as soon
 *   as it sees no further `executeSql` call already in flight or queued --
 *   with no way for it to know a JS-level continuation (e.g. an
 *   `await`-deferred follow-up request) is still coming. Detected via
 *   arity, checking whichever of the two methods this transaction's own
 *   mode actually uses.
 * @this {IDBTransactionFull}
 * @returns {boolean}
 */
IDBTransaction.prototype.__usesStandardDriver = function () {
    const me = this;
    const dbConn = me.db && me.db.__db;
    const dbMethodName = me.mode === 'readonly' ? 'readTransaction' : 'transaction';
    const supportsNonstandardTransCb = Boolean(
        dbConn && typeof dbConn[dbMethodName] === 'function' && dbConn[dbMethodName].length >= 4
    );
    return !supportsNonstandardTransCb;
};

/**
 * In Node, the real (SQL-commit-capable) `__transFinishedCb` is only
 * installed once the underlying WebSQL driver's own SQL-queue-idle check
 * has fired at least once for this transaction (asynchronously, via the
 * `nonstandardTransCb` passed to `db.transaction`/`.readTransaction`).
 * Since our own request processing can now finish synchronously (e.g., a
 * trivial upgrade using a synchronous SQL driver), it is possible to reach
 * transaction completion here before that has happened, in which case
 * `__transFinishedCb` is still the non-committing default above. Calling
 * that default directly would silently skip the actual SQL commit and
 * leave the underlying WebSQL transaction "running" forever, hanging any
 * later transaction on that same database connection. So, if the real
 * callback isn't installed yet, defer and retry until it is.
 * @this {IDBTransactionFull}
 * @param {boolean} err
 * @param {(bool?: boolean) => void} cb
 * @returns {void}
 */
IDBTransaction.prototype.__callTransFinishedCb = function (err, cb) {
    const me = this;
    if (me.__completed || me.__transFinishedCbFired) {
        // Either this transaction's `nonstandardTransCb` installation (see
        //   `__executeRequests`) already found `__transactionEndCallback` set
        //   and fired `__transFinishedCb` itself in the meantime -- a race with
        //   this call's own (possibly `setTimeout`-deferred) retry below -- or
        //   this same call already fired it on an earlier retry. Either way,
        //   don't fire a second commit/rollback for the same transaction.
        //   `__transFinishedCbFired` is checked in addition to `__completed`
        //   because `__completed` isn't set until the resulting SQL commit/
        //   rollback round trip actually finishes, which is too late to stop
        //   the other side from *also* firing while that's still in flight.
        return;
    }
    if (me.__transFinishedCb === IDBTransaction.prototype.__transFinishedCb) {
        // Waiting here for the non-standard 4th callback to install the real
        //  `__transFinishedCb` would defer forever on a standard driver, which
        //  never invokes it -- call the default instead (the driver auto-commits
        //  on its own).
        if (me.__usesStandardDriver()) {
            me.__transFinishedCbFired = true;
            me.__transFinishedCb(err, cb);
            return;
        }
        setTimeout(() => {
            me.__callTransFinishedCb(err, cb);
        }, 0);
        return;
    }
    me.__transFinishedCbFired = true;
    me.__transFinishedCb(err, cb);
};
/**
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__executeRequests = function () {
    const me = this;
    /* c8 ignore start -- Dead code: `__executeRequests` has exactly one caller (a single `setTimeout` scheduled once per transaction), so `me.__running` can never already be `true` when this function starts. */
    if (me.__running) {
        if (CFG.DEBUG) { console.log('Looks like the request set is already running', me.mode); }
        return;
    }
    /* c8 ignore stop -- see comment above */

    // The synchronous script that created this transaction (and
    //   synchronously queued whatever requests it wanted to) has now
    //   definitely returned control to the event loop -- this callback was
    //   itself deferred via `setTimeout(..., 0)` for exactly that reason.
    //   So the transaction's initial "active" window closes here, until the
    //   first dispatched request's handler (see `success`/`error` below)
    //   reopens it.
    me.__handlerActive = false;

    me.__running = true;

    me.db.__db[me.mode === 'readonly' ? 'readTransaction' : 'transaction']( // `readTransaction` is optimized, at least in `node-websql`
        function executeRequests (tx) {
            me.__tx = tx;
            const isStandardDriver = me.__usesStandardDriver();
            /** @type {RequestInfo} */
            let q,
                i = -1;

            // On a standard driver, `keepAliveAndWait` issues a SQL query, which
            //   is a macrotask. Otherwise it issues ten microtasks.
            const keepAliveAttempts = isStandardDriver ? 1 : 10;

            /**
             * A continuation that must still be able to observe the
             *   transaction as safe to extend (e.g., re-checking whether an
             *   `await`-based follow-up request has arrived yet, or giving a
             *   same-tick microtask scheduled from a handler a chance to run
             *   first) can normally just be deferred via `queueMicrotask`.
             *   That alone isn't safe on a standard (3-argument) driver,
             *   though: it finalizes its own underlying SQL transaction
             *   synchronously, as soon as it sees no further `executeSql`
             *   call already in flight or queued, and a microtask hop by
             *   itself never issues one -- so the driver already considers
             *   the transaction done by the time the deferred continuation
             *   runs, silently dropping whatever it tries to do next. Issuing
             *   a harmless `SELECT 1` instead keeps the driver's own queue
             *   non-empty across that same gap, at the cost of a real SQL
             *   round trip; Node's driver doesn't need this since its real
             *   commit/rollback is already deferred separately, via
             *   `nonstandardTransCb`.
             * @param {() => void} cb
             * @returns {void}
             */
            function keepAliveAndWait (cb) {
                if (!isStandardDriver) {
                    queueMicrotask(cb);
                    return;
                }
                /* c8 ignore start -- Browser-only path: in every automated test environment (Node's websql-configurable/better-sqlite3 driver, and the fake/mock drivers modeled after it) `__usesStandardDriver()` is always `false` (they support the 4-arg `nonstandardTransCb` signature), so `isStandardDriver` is never `true` and this branch is never reached. Only a real standard (3-arg) WebSQL driver, as found in an actual browser, would exercise it. */
                try {
                    tx.executeSql('SELECT 1', [], function () {
                        cb();
                    }, function () {
                        cb();
                        return false; // Don't roll back the transaction over a keep-alive no-op
                    });
                } catch (err) {
                    // The driver has already finalized the transaction (or otherwise
                    //   rejected the call) -- nothing left to hold open. We explicitly
                    //   abort the transaction here.
                    me.__abortTransaction(/** @type {Error|DOMException} */ (err));
                }
                /* c8 ignore stop -- see comment above */
            }

            /**
             * @typedef {unknown} IDBRequestResult
             */

            /**
             * @param {IDBRequestResult} [result]
             * @param {import('./IDBRequest.js').IDBRequestFull} [req]
             * @returns {void}
             */
            function success (result, req) {
                /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path (e.g. a driver-level failure or explicit `abort()`) racing with this request's own in-flight SQL success callback; not reliably reproducible without directly manipulating the SQL driver's callback timing. */
                if (me.__errored || me.__requestsFinished) {
                    // We've already called "onerror", "onabort", or thrown within the transaction, so don't do it again.
                    return;
                }
                /* c8 ignore stop -- see comment above */
                if (req) {
                    q.req = req; // Need to do this in case of cursors
                }
                /* c8 ignore start -- Dead code: `launchQueuedOp` only ever passes `success` as a callback in the branch where `q.req` is already truthy, and a falsy `req` param here leaves `q.req` unchanged, so `q.req` can't be falsy at this point. */
                if (!q.req) {
                    return;
                }
                /* c8 ignore stop -- see comment above */
                /* c8 ignore start -- Defensive: only reached if the SQL driver invoked this request's success callback more than once for the same queued op; not reliably reproducible without directly manipulating the SQL driver. */
                if (q.req.__done) { // Avoid continuing with aborted requests
                    return;
                }
                /* c8 ignore stop -- see comment above */
                q.req.__done = true;
                q.req.__result = result;
                q.req.__error = null;

                me.__active = true;
                me.__handlerActive = true;
                const e = createEvent('success');
                q.req.dispatchEvent(e);
                // Do not set __active or __handlerActive flags to false yet:
                //   https://github.com/w3c/IndexedDB/issues/87 -- a follow-up
                //   request queued from an `await`-based continuation of this
                //   one (a microtask, not a further synchronous call within
                //   this handler) must still pass `__assertActive`'s check of
                //   both flags. `checkQueueEntry` (see `executeNextRequest`)
                //   is what actually resets `__handlerActive`, once it's
                //   confirmed (across its own bounded microtask wait) that no
                //   such continuation queued anything.
                /* c8 ignore start -- Deliberately not tested: throwing from a request's `onsuccess` handler to exercise this branch would surface as an uncaught error through this test suite's `window.onerror` shim, which (per `retention-spec.js`'s `assertLater` comment) can trigger unbounded recursion here; not safe to trigger directly. */
                if (e.__legacyOutputDidListenersThrowError) {
                    logError('Error', 'An error occurred in a success handler attached to request chain', e.__legacyOutputDidListenersThrowError); // We do nothing else with this error as per spec
                    if (!me.__committed) { // An explicit `commit()` locks in the commit, so errors thrown afterward must not abort it
                        // me.__active = false;
                        me.__abortTransaction(createDOMException('AbortError', 'A request was aborted (in user handler after success).'));
                        return;
                    }
                }
                /* c8 ignore stop -- see comment above */
                util.runContinuationSafely(advanceAfterDispatch);
            }

            /**
             * @param {[
             *   tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default|DOMException|Error,
             *   err?: Error & {code?: number}
             * ]} args
             * @returns {void}
             */
            function error (...args /* tx, err */) {
                /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path racing with this request's own in-flight SQL error callback; not reliably reproducible without directly manipulating the SQL driver's callback timing. */
                if (me.__errored || me.__requestsFinished) {
                    // We've already called "onerror", "onabort", or thrown within
                    //  the transaction, so don't do it again.
                    return;
                }
                /* c8 ignore stop -- see comment above */
                /* c8 ignore start -- Defensive: only reached if the SQL driver invoked this request's error callback more than once, or after its success callback already ran; not reliably reproducible without directly manipulating the SQL driver. */
                if (q.req && q.req.__done) { // Avoid continuing with aborted requests
                    return;
                }
                /* c8 ignore stop -- see comment above */
                const err = /** @type {Error|DOMException} */ (findError(args));
                if (!q.req) {
                    me.__abortTransaction(err);
                    return;
                }

                // Fire an error event for the current IDBRequest
                q.req.__done = true;
                q.req.__error = err;
                q.req.__result = undefined; // Must be undefined if an error per `result` getter
                q.req.addLateEventListener(
                    'error',
                    /**
                     * @param {Event & {__legacyOutputDidListenersThrowError: boolean}} e
                     * @returns {void}
                     */
                    function (e) {
                        if (e.cancelable && e.defaultPrevented && !e.__legacyOutputDidListenersThrowError) {
                            advanceAfterDispatch();
                        }
                    }
                );
                q.req.addDefaultEventListener('error', function () {
                    /* c8 ignore start -- Defensive: this default listener is skipped entirely by `eventtargeter` whenever the event was `preventDefault()`-ed (the only case in which the shared `q` variable above could have already advanced to a different, non-request queue entry by the time a default listener runs); not reachable via the public API under normal (synchronous) dispatch. */
                    if (!q.req) {
                        return;
                    }
                    /* c8 ignore stop -- see comment above */
                    me.__abortTransaction(q.req.__error);
                });

                me.__active = true;
                me.__handlerActive = true;
                const e = createEvent('error', err, {bubbles: true, cancelable: true});
                q.req.dispatchEvent(e);
                // Do not set __active or __handlerActive flags to false yet --
                //   see the matching comment in `success`, above.
                /* c8 ignore start -- Deliberately not tested: throwing from a request's `onerror` handler to exercise this branch would surface as an uncaught error through this test suite's `window.onerror` shim, which (per `retention-spec.js`'s `assertLater` comment) can trigger unbounded recursion here; not safe to trigger directly. */
                if (!e.__legacyOutputDidListenersThrowError) {
                    return;
                }

                logError('Error', 'An error occurred in an error handler attached to request chain', e.__legacyOutputDidListenersThrowError); // We do nothing else with this error as per spec
                e.preventDefault(); // Prevent 'error' default as steps indicate we should abort with `AbortError` even without cancellation
                if (me.__committed) { // An explicit `commit()` locks in the commit, so errors thrown afterward must not abort it
                    util.runContinuationSafely(advanceAfterDispatch);
                    return;
                }
                me.__abortTransaction(createDOMException('AbortError', 'A request was aborted (in user handler after error).'));
                /* c8 ignore stop -- see comment above */
            }

            /**
             * Sets up `q` for the current queue index and, for a genuine
             *   request (not one of our internal non-request queue entries),
             *   deactivates the transaction for the duration of its
             *   (possibly async) work. Returns `false` if there's nothing to
             *   do (an already-aborted request).
             * @returns {boolean}
             */
            function prepareNextRequest () {
                q = me.__requests[i];
                if (!q.req) {
                    // Non-standard, non-`IDBRequest` queue entries (e.g.
                    //   the internal `onupgradeneeded` dispatch op in
                    //   `IDBFactory.js`) dispatch straight to user code
                    //   without going through `success`/`error` below --
                    //   unlike those, they never restore `__active`/
                    //   `__handlerActive` to `true` before doing so, so
                    //   they rely on the flags being left as they are
                    //   (not reset here).
                    return true;
                }
                /* c8 ignore start -- Defensive: reaching this queue entry via the normal advancement path after it was independently marked `__done` (e.g. by `__abortTransaction`'s own separate, async per-request error dispatch) requires a narrow race between that async cleanup and this synchronous advancement; not reliably reproducible without directly manipulating that timing. */
                if (q.req.__done) { // Avoid continuing with aborted requests
                    return false;
                }
                /* c8 ignore stop -- see comment above */
                // We're now handing off to (possibly async) work for
                //   this request, so the transaction is no longer active
                //   until its own `success`/`error` dispatch (below)
                //   sets these flags again -- a check that happens to
                //   run during this gap (e.g. `commit()` called from an
                //   unrelated `setTimeout`) must see the transaction as
                //   inactive, per spec.
                me.__active = false;
                me.__handlerActive = false;
                return true;
            }

            /**
             * @returns {void}
             */
            function launchQueuedOp () {
                try {
                    if (!q.req) {
                        q.op(tx, q.args, () => util.runContinuationSafely(executeNextRequest), error);
                        return;
                    }
                    q.op(tx, q.args, success, error, executeNextRequest);
                /* c8 ignore start -- Defensive: `q.op` (the SQL driver callback) is expected to report failures via its own `error`/`failure` callback argument rather than throwing synchronously; not reliably reproducible without directly forcing the driver to throw. */
                } catch (e) {
                    error(/** @type {Error} */ (e));
                }
                /* c8 ignore stop -- see comment above */
            }

            /**
             * @returns {void}
             */
            function runQueuedRequest () {
                /* c8 ignore start -- Defensive: only reached if `prepareNextRequest` returns `false` (see its own ignore comment above for why that's not reliably reproducible). */
                if (!prepareNextRequest()) {
                    return;
                }
                /* c8 ignore stop -- see comment above */
                launchQueuedOp();
            }

            /**
             * A request's `success`/`error` event fires (and any `await`-based
             *   continuation watching it resolves) before this check runs, since
             *   that dispatch happens synchronously above, one call frame up.
             *   If such a continuation queues a follow-up request, it does so
             *   from a microtask -- so if the JS-level queue is merely found
             *   empty here, that doesn't yet mean no more work is coming, only
             *   that none has been queued *yet*. Re-check across a small, bounded
             *   number of further turns (see `keepAliveAndWait`, letting a typical
             *   `await` chain like `await store.put(...); await store.get(...)`
             *   catch up) before finally concluding the transaction is genuinely done.
             *   Applies to `readonly` transactions too, not just `readwrite`/
             *   `versionchange`: a `readonly` transaction's `complete` event
             *   can otherwise fire synchronously, immediately after its last
             *   request's `success` handler returns -- before an `await`-based
             *   consumer of that same handler (e.g. one that resolves a
             *   promise from within `onsuccess` and only attaches `oncomplete`
             *   afterward) ever gets a turn to run, so it can miss `complete`
             *   afterward) ever gets a turn to run, so it can miss `complete`
             *   entirely. On a non-standard driver, `readonly` requests don't hold
             *   a real SQL transaction open, so there's no file-lock/connection
             *   collision risk. On a standard driver, the wait now issues real SQL
             *   inside the read transaction, so this does carry a slight risk.
             * @param {number} attemptsLeft
             * @returns {void}
             */
            function checkQueueEntry (attemptsLeft) {
                /* c8 ignore start -- Defensive: only reached if the transaction is independently errored/finished (e.g. an explicit `abort()`) during this function's keep-alive polling wait; not reliably reproducible without a contrived timing race. */
                if (me.__errored || me.__requestsFinished) {
                    return;
                }
                /* c8 ignore stop -- see comment above */
                if (i < me.__requests.length) {
                    runQueuedRequest();
                    return;
                }
                if (attemptsLeft <= 0) {
                    // All requests in the transaction are done
                    me.__requests = [];
                    if (me.__active) {
                        requestsFinished();
                    }
                    return;
                }
                keepAliveAndWait(() => {
                    checkQueueEntry(attemptsLeft - 1);
                });
            }

            /**
             * @returns {void}
             */
            function executeNextRequest () {
                /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path racing with this continuation; not reliably reproducible without a contrived timing race. */
                if (me.__errored || me.__requestsFinished) {
                    // We've already called "onerror", "onabort", or thrown within the transaction, so don't do it again.
                    return;
                }
                /* c8 ignore stop -- see comment above */
                i++;
                if (i >= me.__requests.length) {
                    checkQueueEntry(keepAliveAttempts);
                    return;
                }
                runQueuedRequest();
            }

            /**
             * Same as `executeNextRequest`, but used specifically as the
             *   continuation from a request's own `success`/`error` dispatch
             *   (see call sites above): gives same-tick microtasks scheduled
             *   from within that handler (e.g. a plain
             *   `Promise.resolve().then(...)`) a chance to run -- and still
             *   observe the transaction as active -- before we deactivate it
             *   again for the next queued request, per
             *   https://github.com/w3c/IndexedDB/issues/87.
             *
             *   This is safe for `readonly` transactions too only because
             *   `__executeRequests` now passes a `nonstandardTransCb` to
             *   `readTransaction()` (matching `.transaction()`) and
             *   `requestsFinished` defers `readonly` completion through
             *   `__transactionEndCallback`/`__callTransFinishedCb` the same
             *   way `readwrite` already did: the WebSQL driver's
             *   "optimized" `readTransaction` path used to finalize the
             *   underlying transaction as soon as no further `executeSql`
             *   call was already in flight or queued, which -- before that
             *   fix -- meant even a microtask-long gap here would let the
             *   driver consider the transaction done, silently dropping
             *   every subsequent queued request (never firing
             *   `success`/`error` for it at all).
             * @returns {void}
             */
            function advanceAfterDispatch () {
                /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished by a concurrent path racing with this continuation; not reliably reproducible without a contrived timing race. */
                if (me.__errored || me.__requestsFinished) {
                    return;
                }
                /* c8 ignore stop -- see comment above */
                i++;
                if (i >= me.__requests.length) {
                    checkQueueEntry(keepAliveAttempts);
                    return;
                }
                keepAliveAndWait(() => {
                    /* c8 ignore start -- Defensive: only reached if the transaction was independently errored/finished (or the next request's preparation failed) by a concurrent path racing with this continuation; not reliably reproducible without a contrived timing race. */
                    if (me.__errored || me.__requestsFinished || !prepareNextRequest()) {
                        return;
                    }
                    /* c8 ignore stop -- see comment above */
                    launchQueuedOp();
                });
            }

            executeNextRequest();
        },
        function webSQLError (webSQLErr) {
            /* c8 ignore start -- Dead code: the underlying websql-configurable driver's `_onTransactionComplete` always passes either `null` or a genuine `Error`/`DOMException` as this callback's argument, never the literal value `true`, under any driver used by the test suite. */
            // @ts-expect-error It's ok
            if (webSQLErr === true) { // Not a genuine SQL error
                return;
            }
            /* c8 ignore stop -- see comment above */
            const err = webSQLErrback(/** @type {Error & {code?: number}} */ (webSQLErr));
            me.__abortTransaction(err);
        },
        function () {
            // For Node, we don't need to try running here as we can keep
            //   the transaction running long enough to rollback (in the
            //   next (non-standard) callback for this transaction call)
            if (me.__transFinishedCb !== IDBTransaction.prototype.__transFinishedCb) { // Node
                return;
            }
            /* c8 ignore start -- Defensive: reaching this callback before `requestsFinished` has already set `__transactionEndCallback` (or finished) would require the underlying driver's own "queue empty" signal to race ahead of this codebase's own request-completion tracking; not observed (nor reliably reproducible) in this test suite, where the latter always wins. */
            if (!me.__transactionEndCallback && !me.__requestsFinished) {
                me.__transactionFinished = true;
                return;
            }
            /* c8 ignore stop -- see comment above */
            /* c8 ignore start -- Dead code in practice: by the time this callback runs, `requestsFinished` has always already set `__transactionEndCallback` (per the guard above), and `__completed`/`__transFinishedCbFired` are always already set true by `requestsFinished`'s own `__callTransFinishedCb` call, so this guard always returns early and the fall-through body below is never reached; not reliably reproducible without a contrived timing race. */
            if (!me.__transactionEndCallback || me.__completed || me.__transFinishedCbFired) {
                return;
            }

            me.__transFinishedCbFired = true;
            me.__transFinishedCb(me.__errored, me.__transactionEndCallback);
            /* c8 ignore stop -- see comment above */
        },
        function (currentTask, err, done, rollback, commit) {
            /* c8 ignore start -- Defensive: `err` here would mean the underlying WebSQL/SQLite driver reported a genuine unhandled SQL error bubbling out of this transaction's own executed statements -- every `executeSql` error callback in this codebase already handles/reports its own errors (returning `false`), so this is not reliably reproducible without mocking the SQL layer. */
            if (err) {
                return true;
            }
            /* c8 ignore stop -- see comment above */
            // `readonly` transactions never hold a real SQL transaction open
            //   (see `WebSQLTransaction`'s constructor skipping `BEGIN;` for
            //   them), so there's no commit/rollback round trip to defer --
            //   `done` itself is the "genuinely finished" signal for them,
            //   called synchronously once `requestsFinished` (via
            //   `__callTransFinishedCb`) confirms no further request is
            //   coming.
            me.__transFinishedCb = currentTask.readOnly
                ? function (err, cb) {
                    done(err);
                    if (cb) {
                        cb();
                    }
                }
                : function (err, cb) {
                    if (err) {
                        rollback(err, cb);
                    } else {
                        commit(cb);
                    }
                };
            // Guarded by `__transFinishedCbFired`, not just `__completed`: this
            //   installation can race `IDBTransaction.prototype.__callTransFinishedCb`'s
            //   own `setTimeout` retry (see there) -- both watch for
            //   `__transFinishedCb` to become installed and `__transactionEndCallback`
            //   to become set, and either could observe both conditions first.
            //   `__completed` alone isn't set until the resulting SQL commit/rollback
            //   round trip actually finishes, which is too late to prevent the other
            //   side from *also* firing in the meantime.
            if (me.__transactionEndCallback && !me.__completed && !me.__transFinishedCbFired) {
                me.__transFinishedCbFired = true;
                me.__transFinishedCb(me.__errored, me.__transactionEndCallback);
            }
            return false;
        }
    );

    /**
     * @returns {void}
     */
    function requestsFinished () {
        me.__active = false;
        me.__handlerActive = false;
        me.__requestsFinished = true;

        /**
         * @throws {Error}
         * @returns {void}
         */
        function complete () {
            me.__completed = true;
            /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
            if (CFG.DEBUG) { console.log('Transaction completed'); }
            const evt = createEvent('complete');
            try {
                me.__internal = true;
                me.dispatchEvent(evt);
                me.__internal = false;
                me.dispatchEvent(createEvent('__complete'));
                /* c8 ignore start -- Deliberately not tested: throwing from an `oncomplete`/`__complete` handler to exercise this branch would surface as an uncaught error through this test suite's `window.onerror` shim, which (per `retention-spec.js`'s `assertLater` comment) can trigger unbounded recursion here; not safe to trigger directly. */
            } catch (e) {
                me.__internal = false;
                // An error occurred in the "oncomplete" handler.
                // It's too late to call "onerror" or "onabort". Throw a global error instead.
                // (this may seem odd/bad, but it's how all native IndexedDB implementations work)
                me.__errored = true;
                throw e;
                /* c8 ignore stop -- see comment above */
            } finally {
                activeTransactions.delete(me);
                me.__storeHandles = Object.create(null);
                releaseFinishedTransaction(me);
            }
        }
        if (me.mode === 'readwrite' || me.mode === 'readonly') {
            /* c8 ignore start -- Dead code in practice: `__transactionFinished` is only ever set by the driver-queue-idle-races-ahead scenario described above (also `c8 ignore`d there), which is not observed in this test suite. */
            if (me.__transactionFinished) {
                complete();
                return;
            }
            /* c8 ignore stop -- see comment above */
            me.__transactionEndCallback = complete;
            // The underlying SQL driver's own "queue empty" check
            //   (`nonstandardTransCb`, above) typically already ran and
            //   installed the real `__transFinishedCb` *before* this point --
            //   it fires synchronously once the last SQL batch's results are
            //   processed, whereas `requestsFinished` can now be reached only
            //   after `checkQueueEntry`'s bounded microtask wait, i.e. later.
            //   When that happens, its check for `me.__transactionEndCallback`
            //   (not yet set at that earlier time) finds nothing to do and
            //   just returns, so nothing else will ever re-trigger the actual
            //   commit unless this explicitly does so now. For `readonly`,
            //   `__transFinishedCb` (installed by the `nonstandardTransCb`
            //   passed to `readTransaction()`, above) just calls the WebSQL
            //   driver's own `done` -- there's no real commit/rollback SQL
            //   step for a `readonly` transaction.
            me.__callTransFinishedCb(me.__errored, complete);
            return;
        }
        const ev = /** @type {Event & {complete: () => void}} */ (
            createEvent('__beforecomplete')
        );
        ev.complete = complete;
        me.dispatchEvent(ev);
    }
};

/**
 * Creates a new IDBRequest for the transaction.
 * NOTE: The transaction is not queued until you call {@link IDBTransaction#__pushToQueue}.
 * @param {import('./IDBDatabase.js').IDBDatabaseFull} source
 * @this {IDBTransactionFull}
 * @returns {IDBRequest}
 */
IDBTransaction.prototype.__createRequest = function (source) {
    const me = this;
    const request = IDBRequest.__createInstance();
    /* c8 ignore next -- Defensive: every call site (via `__addToTransactionQueue` or directly) always passes an explicit `source`, so the `me.db` fallback is not reachable via the public API. */
    request.__source = source !== undefined ? source : me.db;
    request.__transaction = me;
    return request;
};

/**
 * @typedef {(
 *   tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default,
 *   args: unknown[],
 *   success: (result?: unknown, req?: import('./IDBRequest.js').IDBRequestFull) => void,
 *   error: (
 *     tx: import('websql-configurable/lib/websql/WebSQLTransaction.js').default|Error|DOMException,
 *     err?: Error & {code?: number}
 *   ) => void,
 *   executeNextRequest?: () => void
 * ) => void} SQLCallback
 */

/**
 * Adds a callback function to the transaction queue.
 * @param {SQLCallback} callback
 * @param {unknown[]} args
 * @param {import('./IDBDatabase.js').IDBDatabaseFull|
 *   import('./IDBObjectStore.js').IDBObjectStoreFull|
 *   import('./IDBIndex.js').IDBIndexFull} source
 * @this {IDBTransactionFull}
 * @returns {import('./IDBRequest.js').IDBRequestFull}
 */
IDBTransaction.prototype.__addToTransactionQueue = function (callback, args, source) {
    const request = this.__createRequest(source);
    this.__pushToQueue(request, callback, args);
    return request;
};

/**
 * Adds a callback function to the transaction queue without generating a
 *   request.
 * @param {SQLCallback} callback
 * @param {unknown[]} args
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__addNonRequestToTransactionQueue = function (callback, args) {
    this.__pushToQueue(null, callback, args);
};

/**
 * Adds an IDBRequest to the transaction queue.
 * @param {import('./IDBRequest.js').IDBRequestFull|null} request
 * @param {SQLCallback} callback
 * @param {unknown[]} args
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__pushToQueue = function (request, callback, args) {
    this.__assertActive();
    this.__requests.push({
        op: callback,
        args,
        req: request
    });
};

/**
 * @throws {DOMException}
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__assertActive = function () {
    /* c8 ignore start -- Defensive: every call site (via `__addToTransactionQueue`/`__addNonRequestToTransactionQueue`) either already performed the static `IDBTransaction.__assertActive(tx)` check synchronously just beforehand, or queues against a transaction just created fresh (necessarily active), so this redundant instance-level check is not reachable via the public API. */
    if (!this.__active || !this.__handlerActive || this.__committed) {
        throw createDOMException('TransactionInactiveError', 'A request was placed against a transaction which is currently not active, or which is finished');
    }
    /* c8 ignore stop -- see comment above */
};

/**
 * @throws {DOMException}
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__assertWritable = function () {
    if (this.mode === 'readonly') {
        throw createDOMException('ReadOnlyError', 'The transaction is read only');
    }
};

/* c8 ignore start -- Dead code: this instance method has no callers anywhere in src/ (confirmed via grep); every real call site uses the static `IDBTransaction.__assertVersionChange(tx)` directly instead. */
/**
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__assertVersionChange = function () {
    IDBTransaction.__assertVersionChange(this);
};
/* c8 ignore stop -- see comment above */

/**
 * Returns the specified object store.
 * @param {string} objectStoreName
 * @this {IDBTransactionFull}
 * @returns {IDBObjectStore}
 */
IDBTransaction.prototype.objectStore = function (objectStoreName) {
    const me = this;
    if (!(me instanceof IDBTransaction)) {
        throw new TypeError('Illegal invocation');
    }
    if (arguments.length === 0) {
        throw new TypeError('No object store name was specified');
    }
    IDBTransaction.__assertNotFinished(me);
    if (me.__objectStoreNames.indexOf(objectStoreName) === -1) { // eslint-disable-line unicorn/prefer-includes -- Not supported
        throw createDOMException('NotFoundError', objectStoreName + ' is not participating in this transaction');
    }
    const store = me.db.__objectStores[objectStoreName];
    /* c8 ignore start -- Defensive: `me.__objectStoreNames` (checked just above) and `me.db.__objectStores` are always kept in sync by every code path that adds/renames/removes a store, so a name that passes the participation check above should always also be found here; not reliably reproducible via the public API. */
    if (!store) {
        throw createDOMException('NotFoundError', objectStoreName + ' does not exist in ' + me.db.name);
    }
    /* c8 ignore stop -- see comment above */

    if (!Object.hasOwn(me.__storeHandles, objectStoreName) ||
        // These latter conditions are to allow store
        //   recreation to create new clone object
        me.__storeHandles[objectStoreName].__pendingDelete ||
        me.__storeHandles[objectStoreName].__deleted) {
        me.__storeHandles[objectStoreName] = IDBObjectStore.__clone(store, me);
    }
    return me.__storeHandles[objectStoreName];
};

/**
 *
 * @param {Error|DOMException|null} err
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.__abortTransaction = function (err) {
    const me = this;
    logError('Error', 'An error occurred in a transaction', err);
    /* c8 ignore start -- Defensive re-entrancy guard: only reached if `__abortTransaction` is invoked a second time on the same transaction after `__errored` is already `true` (e.g. two independent internal error paths racing); not reliably reproducible without a contrived timing race. */
    if (me.__errored) {
        // We've already called "onerror", "onabort", or thrown, so don't do it again.
        return;
    }
    /* c8 ignore stop -- see comment above */
    me.__errored = true;

    if (me.mode === 'versionchange') { // Steps for aborting an upgrade transaction
        me.db.__version = me.db.__oldVersion;
        me.db.__objectStoreNames = me.db.__oldObjectStoreNames;
        me.__objectStoreNames = me.db.__oldObjectStoreNames;
        Object.values(me.db.__objectStores).concat(
            Object.values(me.__storeHandles)
        ).forEach(function (store) {
            // Store was already created so we restore to name before the rename
            if ('__pendingName' in store &&
                me.db.__oldObjectStoreNames.indexOf(/** @type {string} */ (store.__pendingName)) > -1 // eslint-disable-line unicorn/prefer-includes -- Not supported
            ) {
                store.__name = store.__originalName;
            }
            store.__indexNames = store.__oldIndexNames;
            delete store.__pendingDelete;
            Object.values(store.__indexes).concat(
                Object.values(store.__indexHandles)
            ).forEach(function (index) {
                // Index was already created so we restore to name before the rename
                if ('__pendingName' in index &&
                    store.__oldIndexNames.indexOf(/** @type {string} */ (index.__pendingName)) > -1 // eslint-disable-line unicorn/prefer-includes -- Not supported
                ) {
                    index.__name = index.__originalName;
                }
                delete index.__pendingDelete;
            });
        });
    }
    me.__active = false; // Setting here and in requestsFinished for https://github.com/w3c/IndexedDB/issues/87
    activeTransactions.delete(me);

    if (err !== null) {
        me.__error = err;
    }

    /* c8 ignore start -- Defense in depth: `err` is only ever `null` here via `IDBTransaction.prototype.abort`'s own `__abortTransaction(null)` call, which now checks `__requestsFinished` itself first and throws `InvalidStateError` synchronously before ever reaching this point -- so this guard should not see a non-null `err` in practice. */
    if (me.__requestsFinished && err !== null) {
        // The transaction has already completed, so we can't call "onerror" or "onabort".
        // So throw the error instead.
        setTimeout(() => {
            throw err;
        }, 0);
    }
    /* c8 ignore stop -- see comment above */

    /**
     * @param {import('websql-configurable/lib/websql/WebSQLTransaction.js').default|null} [tx]
     * @param {import('websql-configurable/lib/websql/WebSQLResultSet.js').default|(Error & {code?: number})|{code: 0}} [errOrResult]
     * @returns {void}
     */
    function abort (tx, errOrResult) {
        if (!tx) {
            /* c8 ignore next -- Debug-only log; only reached via the no-op `abort()` calls below (rare paths), and requires `CFG.DEBUG` to have any effect anyway. */
            if (CFG.DEBUG) { console.log('Rollback not possible due to missing transaction', me); }
        /* c8 ignore start -- Defensive: the underlying WebSQL/SQLite driver erroring on the manual `ROLLBACK` executed below (with a result object exposing a numeric `code`) is not reliably reproducible without mocking the SQL layer. */
        } else if (errOrResult && 'code' in errOrResult && typeof errOrResult.code === 'number') {
            if (CFG.DEBUG) { console.log('Rollback erred; feature is probably not supported as per WebSQL', me); }
        /* c8 ignore stop -- see comment above */
        /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
        } else if (CFG.DEBUG) { console.log('Rollback succeeded', me); }

        me.dispatchEvent(createEvent('__preabort'));
        me.__requests.filter(function (q, i, arr) { // eslint-disable-line promise/no-promise-in-callback -- Sync promise
            return q.req && !q.req.__done && [i, -1].includes(
                arr.map((q) => q.req).lastIndexOf(q.req)
            );
        }).reduce(function (promises, q) {
            // We reduce to a chain of promises to be queued in order, so we cannot
            //  use `Promise.all`, and I'm unsure whether `setTimeout` currently
            //  behaves first-in-first-out with the same timeout so we could
            //  just use a `forEach`.
            return promises.then(function () {
                /* c8 ignore start -- Dead code: the preceding `.filter()` only keeps entries with a truthy `q.req`, and nothing ever resets `q.req` back to a falsy value afterward, so this invariant can't actually be violated. */
                if (!q.req) {
                    throw new Error('Missing request');
                }
                /* c8 ignore stop -- see comment above */
                q.req.__done = true;
                q.req.__result = undefined;
                q.req.__error = createDOMException('AbortError', 'A request was aborted (an unfinished request).');
                const reqEvt = createEvent('error', q.req.__error, {bubbles: true, cancelable: true});
                return new SyncPromise(
                    /** @type {(resolve: (value?: unknown) => void) => void} */
                    (resolve) => {
                        setTimeout(() => {
                            /* c8 ignore start -- Dead code: same invariant as above -- `q.req` was already confirmed truthy by the outer `.filter()` and is never reset. */
                            if (!q.req) {
                                throw new Error('Missing request');
                            }
                            /* c8 ignore stop -- see comment above */
                            q.req.dispatchEvent(reqEvt); // No need to catch errors
                            resolve();
                        }, 0);
                    }
                );
            });
        }, SyncPromise.resolve(undefined)).then(function () { // Also works when there are no pending requests
            const evt = createEvent('abort', err, {bubbles: true, cancelable: false});
            setTimeout(() => {
                me.__abortFinished = true;
                me.dispatchEvent(evt);
                me.__storeHandles = Object.create(null);
                me.dispatchEvent(createEvent('__abort'));
                releaseFinishedTransaction(me);
            }, 0);
            return undefined;
        /* c8 ignore start -- Diagnostic safety net: nothing in the preceding promise chain normally rejects (the only throws it could catch are the dead invariant-violation checks above), so this handler is not reachable in practice. */
        }).catch((err) => {
            console.log('Abort error');
            throw err;
        });
        /* c8 ignore stop -- see comment above */
    }

    me.__transFinishedCb(true, function (rollback) {
        if (rollback && me.__tx) { // Not supported in standard SQL (and WebSQL errors should
            //   rollback automatically), but for Node.js, etc., we give chance for
            //   manual aborts which would otherwise not work.
            if (me.mode === 'readwrite') {
                /* c8 ignore start -- Dead code in practice: `__transactionFinished` is only ever set by the driver-queue-idle-races-ahead scenario described earlier in this file (also `c8 ignore`d there), which is not observed in this test suite. */
                if (me.__transactionFinished) {
                    abort();
                    return;
                }
                /* c8 ignore stop -- see comment above */
                me.__transactionEndCallback = abort;
                return;
            }
            try {
                me.__tx.executeSql(
                    'ROLLBACK',
                    [],
                    abort,
                    /** @type {import('websql-configurable/lib/websql/WebSQLTransaction.js').SqlErrorCallback} */ (abort)
                ); // Not working in some circumstances, even in Node
            /* c8 ignore start -- Defensive: the underlying WebSQL/SQLite driver throwing synchronously on `ROLLBACK` is not reliably reproducible without mocking the SQL layer. */
            } catch (err) {
                // Browser errs when transaction has ended and since it most likely already erred here,
                //   we call to abort
                abort();
            }
            /* c8 ignore stop -- see comment above */
        } else {
            abort(null, {code: 0});
        }
    });
};

/**
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.abort = function () {
    const me = this;
    if (!(me instanceof IDBTransaction)) {
        throw new TypeError('Illegal invocation');
    }
    /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
    if (CFG.DEBUG) { console.log('The transaction was aborted', me); }
    IDBTransaction.__assertNotFinished(me);
    if (me.__committed) {
        throw createDOMException('InvalidStateError', 'The transaction has already been committed');
    }
    if (me.__requestsFinished) {
        // All requests have already finished and the transaction is
        //   auto-committing (the async SQL commit round trip just hasn't
        //   resolved yet) -- too late to abort per spec, even though
        //   `__committed` itself isn't set until that round trip actually
        //   finishes.
        throw createDOMException('InvalidStateError', 'The transaction is already committing');
    }
    me.__abortTransaction(null);
};

/**
 * @see https://www.w3.org/TR/IndexedDB/#dom-idbtransaction-commit
 * @this {IDBTransactionFull}
 * @returns {void}
 */
IDBTransaction.prototype.commit = function () {
    const me = this;
    if (!(me instanceof IDBTransaction)) {
        throw new TypeError('Illegal invocation');
    }
    if (!me.__active || !me.__handlerActive || me.__committed) {
        throw createDOMException('InvalidStateError', 'Failed to execute \'commit\' on \'IDBTransaction\': The transaction is not active.');
    }
    /* c8 ignore next -- Debug-only log; no test sets `CFG.DEBUG`. */
    if (CFG.DEBUG) { console.log('The transaction was explicitly committed', me); }
    me.__committed = true;
};

IDBTransaction.prototype[Symbol.toStringTag] = 'IDBTransactionPrototype';

/**
 *
 * @param {IDBTransactionFull|null|undefined} tx
 * @returns {void}
 */
IDBTransaction.__assertVersionChange = function (tx) {
    if (!tx || tx.mode !== 'versionchange') {
        throw createDOMException('InvalidStateError', 'Not a version transaction');
    }
};
/**
 *
 * @param {IDBTransactionFull|null} tx
 * @throws {DOMException}
 * @returns {void}
 */
IDBTransaction.__assertNotVersionChange = function (tx) {
    if (tx && tx.mode === 'versionchange') {
        throw createDOMException('InvalidStateError', 'Cannot be called during a version transaction');
    }
};

/**
 *
 * @param {IDBTransactionFull|null|undefined} tx
 * @throws {DOMException}
 * @returns {void}
 */
IDBTransaction.__assertNotFinished = function (tx) {
    if (!tx || tx.__completed || tx.__abortFinished || tx.__errored) {
        throw createDOMException('InvalidStateError', 'Transaction finished by commit or abort');
    }
};

// object store methods behave differently: see https://github.com/w3c/IndexedDB/issues/192
/* c8 ignore start -- Dead code: this function has no callers anywhere in src/ (confirmed via grep); object store methods use `IDBTransaction.__assertActive`/`__assertNotFinished` directly instead. */
/**
 *
 * @param {IDBTransactionFull} tx
 * @returns {void}
 */
IDBTransaction.__assertNotFinishedObjectStoreMethod = function (tx) {
    try {
        IDBTransaction.__assertNotFinished(tx);
    } catch (err) {
        if (tx && !tx.__completed && !tx.__abortFinished) {
            throw createDOMException('TransactionInactiveError', 'A request was placed against a transaction which is currently not active, or which is finished');
        }
        throw err;
    }
};
/* c8 ignore stop -- see comment above */

/**
 *
 * @param {IDBTransactionFull|null|undefined} tx
 * @throws {DOMException}
 * @returns {void}
 */
IDBTransaction.__assertActive = function (tx) {
    if (!tx || !tx.__active || !tx.__handlerActive || tx.__committed) {
        throw createDOMException('TransactionInactiveError', 'A request was placed against a transaction which is currently not active, or which is finished');
    }
};

/**
 * Used by our `EventTarget.prototype` library to implement bubbling/capturing.
 * @this {IDBTransactionFull}
 * @returns {import('./IDBDatabase.js').IDBDatabaseFull}
 */
IDBTransaction.prototype.__getParent = function () {
    return this.db;
};

/* eslint-disable unicorn/no-top-level-side-effects -- Would be good */
util.defineOuterInterface(IDBTransaction.prototype, listeners);
util.defineReadonlyOuterInterface(IDBTransaction.prototype, readonlyProperties);
util.setOperationNames(IDBTransaction.prototype);

Object.defineProperty(IDBTransaction.prototype, 'constructor', {
    enumerable: false,
    writable: true,
    configurable: true,
    value: IDBTransaction
});

Object.defineProperty(IDBTransaction, 'prototype', {
    writable: false
});
/* eslint-enable unicorn/no-top-level-side-effects -- Would be good */

IDBTransaction.activeTransactions = activeTransactions;

export default IDBTransaction;

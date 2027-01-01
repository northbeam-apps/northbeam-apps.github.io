"use strict";
// PFinance → dashboard. The dashboard is the desktop view of the PFinance app on
// the same site, so it reads the app's own data in this browser (the app's
// IndexedDB "money_app.db", written by sembast) and never asks for a sign-in.
// When the app is signed in to sync, the app itself is started in a hidden
// frame: it pulls the changes made on other devices into that same database
// (the app alone holds and refreshes the sign-in), and the dashboard re-reads.
// Read only: the dashboard never writes into the app's data (its own settings: account-settings.js).
(function () {
    const DB_NAME = 'money_app.db';
    const KIND = { accounts: 'account', categories: 'category', transactions: 'txn', budgets: 'budget' };
    const SYNCED_SETTINGS = new Set(['prefs', 'repeats', 'goals', 'templates']);
    // Minor units per currency unit, as PFinance stores amounts (format.dart decimalsOf; PF_WHOLE have none)
    const UNIT = (cur) => PF_COINS[cur] ? 10 ** PF_COINS[cur] : PF_WHOLE.has(cur) ? 1 : 100;
    const isCode = (cur) => /^[A-Z]{3}$/.test(cur) || !!PF_COINS[cur];
    /**
     * Items with the amounts in coins in the coins' own units. The app kept
     * them with two decimals before the data form that knows the coin; the
     * record's form is its `needs` (lib/data/coins.dart).
     */
    function widenCoins(items) {
        const coins = new Map();
        for (const it of items) if (it.kind === 'account' && it.data && PF_COINS[it.data.currency]) coins.set(it.data.id, it.data.currency);
        const wide = (d, amounts) => {
            const out = { ...d };
            for (const [k, coin] of amounts) if (coin && out[k] != null && pfCoinForm(coin) > (Number(d.needs) || 1)) out[k] = Number(out[k]) * 10 ** (PF_COINS[coin] - 2);
            return out;
        };
        const own = (d) => (d && PF_COINS[d.currency]) ? wide(d, ['initialBalance', 'amount', 'manual', 'startSaved'].map(k => [k, d.currency])) : d;
        return items.map(it => {
            const d = it.data;
            if (!d) return it;
            if (it.kind === 'account') return { ...it, data: own(d) };
            if (it.kind === 'setting' && it.id === 'goals' && Array.isArray(d.v)) return { ...it, data: { ...d, v: d.v.map(own) } };
            if (it.kind === 'txn' && (coins.has(d.accountId) || coins.has(d.toAccountId)))
                return { ...it, data: wide(d, [['amount', coins.get(d.accountId)], ['toAmount', coins.get(d.toAccountId)]]) };
            return it;
        });
    }

    /**
     * The dashboard tells accounts apart by name, the app by id: the second and
     * further accounts of the same name are «Name (2)», «Name (3)» here (first
     * the ones in use, then hidden, then deleted ones, in the app's order).
     */
    function uniqueNames(items) {
        const key = (s) => String(s || '').trim().toLowerCase();
        const rank = (it) => it.deleted || it.data.deleted === true ? 2 : it.data.archived ? 1 : 0;
        const accs = items.filter(it => it.kind === 'account' && it.data && key(it.data.name));
        const all = new Set(accs.map(it => key(it.data.name)));
        if (all.size === accs.length) return items;
        const taken = new Set(), renamed = new Map();
        accs.map((it, i) => ({ it, i })).sort((a, b) => (rank(a.it) - rank(b.it)) || ((Number(a.it.data.sort) || 0) - (Number(b.it.data.sort) || 0)) || (a.i - b.i)).forEach(({ it }) => {
            const name = String(it.data.name).trim();
            if (!taken.has(key(name))) { taken.add(key(name)); return; }
            let n = 2;
            while (all.has(key(`${name} (${n})`)) || taken.has(key(`${name} (${n})`))) n++;
            taken.add(key(`${name} (${n})`));
            renamed.set(it, `${name} (${n})`);
        });
        return items.map(it => renamed.has(it) ? { ...it, data: { ...it.data, name: renamed.get(it) } } : it);
    }

    // Whether the last look found no database at all (the browser's data was cleared), not just a failed read
    let dbGone = false;

    /** Opens the app's database read only; null when the app has never run in this browser. */
    function openDb() {
        return new Promise((resolve) => {
            dbGone = false;
            let req;
            try { req = indexedDB.open(DB_NAME); } catch (_) { resolve(null); return; }
            // No database yet: do not create one (the app creates it with its own layout).
            req.onupgradeneeded = () => { dbGone = true; try { req.transaction.abort(); } catch (_) { } };
            req.onsuccess = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('entry')) { db.close(); resolve(null); return; }
                resolve(db);
            };
            req.onerror = () => resolve(null);
            req.onblocked = () => resolve(null);
        });
    }

    /**
     * Every record of the app as {kind, id, data, deleted} (the shape of the
     * sync server's rows), whether this browser is signed in to sync (and as whom), and a
     * signature that changes with every write. null when there is no app data.
     */
    async function readLocal() {
        const db = await openDb();
        if (!db) return null;
        try {
            const entries = await new Promise((resolve, reject) => {
                const tx = db.transaction('entry', 'readonly');
                const req = tx.objectStore('entry').getAll();
                req.onsuccess = () => resolve(req.result || []);
                req.onerror = () => reject(req.error);
            });
            const items = [];
            let maxId = 0, session = null;
            const keys = await new Promise((resolve) => {
                const tx = db.transaction('entry', 'readonly');
                const req = tx.objectStore('entry').getAllKeys();
                req.onsuccess = () => resolve(req.result || []);
                req.onerror = () => resolve([]);
            });
            for (const k of keys) if (typeof k === 'number' && k > maxId) maxId = k;
            for (const e of entries) {
                if (!e || e.deleted) continue;
                const v = e.value;
                if (e.store === 'sync' && e.key === 'session') { session = v && typeof v === 'object' ? { user: String(v.user || ''), access: String(v.access || ''), expires: Number(v.expires) || 0 } : null; continue; }
                const kind = KIND[e.store];
                if (kind && v && typeof v === 'object') items.push({ kind, id: String(e.key), data: v, deleted: v.deleted === true });
                else if (e.store === 'settings' && SYNCED_SETTINGS.has(e.key)) items.push({ kind: 'setting', id: e.key, data: { v } });
            }
            return { items, signedIn: !!session, session, signature: `${entries.length}|${maxId}` };
        } finally {
            db.close();
        }
    }

    /** Calls onChange (debounced) whenever the app writes its data, in any tab or frame. */
    function watchLocal(onChange) {
        let t = null;
        const fire = () => { clearTimeout(t); t = setTimeout(onChange, 400); };
        let ch = null;
        try {
            ch = new BroadcastChannel('sembast_web_storage_revision');
            ch.onmessage = (m) => { const d = m && m.data; if (!Array.isArray(d) || d[0] === DB_NAME) fire(); };
        } catch (_) { }
        return () => { clearTimeout(t); if (ch) ch.close(); };
    }

    /** Starts the app in a hidden frame so it syncs; stops it again with the returned function (not at once: the dashboard may only be drawn anew). */
    let stopFrame = null, stopTimer = null;
    function startAppSync() {
        clearTimeout(stopTimer);
        if (!stopFrame) stopFrame = addAppFrame();
        return () => {
            clearTimeout(stopTimer);
            stopTimer = setTimeout(() => { stopFrame(); stopFrame = null; }, 5000);
        };
    }
    function addAppFrame() {
        const f = document.createElement('iframe');
        f.src = new URL('../?embed', location.href).href;
        f.title = 'PFinance sync';
        f.setAttribute('aria-hidden', 'true');
        f.tabIndex = -1;
        f.style.cssText = 'position:fixed;width:400px;height:700px;left:-10000px;top:0;border:0;opacity:0;pointer-events:none';
        document.body.appendChild(f);
        return () => f.remove();
    }

    /** Link that opens the PFinance app in this tab. */
    const appUrl = () => new URL('../?app', location.href).href;

    /**
     * Whether the PFinance web app is open to use in the browser. Closed for
     * now (Alex, 2026-12-20): the dashboard then has no «Застосунок» links.
     * To open it again set this, and PF_WEB_APP_OPEN in ../../index.html, to true.
     */
    const webAppOpen = false;

    /**
     * PFinance records → rows in the layout of «Excel для PF» (as
     * lib/ui/export_pf.dart writes them), then through mapExcelRow.
     * Transfers become a Transfer-Out / Transfer-In pair, the other account
     * in Category; EUR is the record's own-day value when PFinance knows it.
     */
    /** PFinance account kinds as the app's «Рахунки» groups them (kindLabels), in its 7 languages. */
    const KIND_LABELS = {
        cash: { uk: 'Готівка', en: 'Cash', de: 'Bargeld', pl: 'Gotówka', es: 'Efectivo', fr: 'Espèces', it: 'Contanti' },
        card: { uk: 'Картки', en: 'Cards', de: 'Karten', pl: 'Karty', es: 'Tarjetas', fr: 'Cartes', it: 'Carte' },
        bank: { uk: 'Банк', en: 'Bank', de: 'Bank', pl: 'Bank', es: 'Banco', fr: 'Banque', it: 'Banca' },
        savings: { uk: 'Заощадження', en: 'Savings', de: 'Ersparnisse', pl: 'Oszczędności', es: 'Ahorros', fr: 'Épargne', it: 'Risparmi' },
        credit: { uk: 'Кредити', en: 'Loans', de: 'Kredite', pl: 'Kredyty', es: 'Préstamos', fr: 'Crédits', it: 'Prestiti' },
        investment: { uk: 'Інвестиції', en: 'Investments', de: 'Investitionen', pl: 'Inwestycje', es: 'Inversiones', fr: 'Investissements', it: 'Investimenti' },
        other: { uk: 'Інше', en: 'Other', de: 'Sonstiges', pl: 'Inne', es: 'Otros', fr: 'Autre', it: 'Altro' },
    };

    // The account's group as PFinance names it (accounts_page.dart groupOf), in the app's language
    function groupLabel(a, language) {
        if (!a) return '';
        const g = String(a.group || '').trim();
        if (g) return g;
        const l = KIND_LABELS[a.kind || 'other'] || KIND_LABELS.other;
        return l[language] || l.uk;
    }
    // The entry of a budget's { from: value } map in force at [k] (models.dart Budget._inForce)
    const inForce = (map, k) => {
        let best = null, v;
        for (const [x, y] of Object.entries(map || {})) {
            const n = Number(x);
            if (n <= k && (best == null || n > best)) { best = n; v = y; }
        }
        return v;
    };
    const yearlyIn = (b, year) => inForce(b.yearly, year) === true;
    // The group of a transfer-expense budget key (`grp:<group>` / `acc:<id>`), else ''
    const budgetGroup = (id, accounts, language) => id.startsWith('grp:') ? id.slice(4) : (id.startsWith('acc:') ? groupLabel(accounts.get(id.slice(4)), language) : '');
    /**
     * Limits of [type] (expense or income) set for the whole [year], as PFinance's yearlyBudgets
     * (stats_page.dart): Map(budget key → minor units), in the order of the
     * categories. A main category (or group) with its own yearly limit covers
     * its subcategories; otherwise each of them stands alone.
     */
    function yearlyLimits(budgets, categories, accounts, base, language, year, type = 'expense') {
        const all = new Map();
        for (const b of budgets) {
            const v = yearlyIn(b, year) ? Number(inForce(b.years, year)) || 0 : 0;
            if (b.categoryId != null && (b.currency || base) === base && v > 0) all.set(String(b.categoryId), v);
        }
        const out = new Map();
        if (!all.size) return out;
        const cats = [...categories.values()].filter(c => c.deleted !== true && (c.type || 'expense') === type).sort((a, b) => (Number(a.sort) || 0) - (Number(b.sort) || 0));
        for (const c of cats.filter(x => !x.parentId)) {
            for (const k of all.has(c.id) ? [c.id] : cats.filter(x => x.parentId === c.id).map(x => x.id)) if (all.has(k)) out.set(k, all.get(k));
        }
        if (type === 'expense') for (const [id, v] of all) {
            const g = budgetGroup(id, accounts, language);
            if (!g) continue;
            const k = all.has('grp:' + g) ? 'grp:' + g : id;
            out.set(k, (out.get(k) || 0) + v);
        }
        return out;
    }
    function toRows(items, mapRow) {
        items = uniqueNames(widenCoins(items));
        const accounts = new Map(), categories = new Map(), txns = [], budgets = [];
        let prefs = {};
        let newest = '';
        for (const it of items) {
            if (it.server_at && it.server_at > newest) newest = it.server_at;
            const d = it.data || {};
            if (it.kind === 'account' && d.id) accounts.set(d.id, d);
            else if (it.kind === 'category' && d.id) categories.set(d.id, d);
            else if (it.kind === 'txn' && d.id && !it.deleted && d.deleted !== true) txns.push(d);
            else if (it.kind === 'budget' && d.id && !it.deleted && d.deleted !== true) budgets.push(d);
            else if (it.kind === 'setting' && it.id === 'prefs' && d.v && typeof d.v === 'object') prefs = d.v;
        }
        const base = prefs.baseCurrency || 'EUR';
        // The yearly limit a record uses up (PFinance yearlyKeyOf), '' if none: [keys] from the main one to the most exact
        pfSetMonthStart(prefs.monthStartDay, prefs.monthStartShift);
        const byYear = new Map();
        const yearKey = (ms, keys, type = 'expense') => {
            const y = Number(periodKey(new Date(ms)).slice(0, 4));
            const at = type + y;
            if (!byYear.has(at)) byYear.set(at, yearlyLimits(budgets, categories, accounts, base, prefs.language, y, type));
            return keys.find(k => byYear.get(at).has(k)) || '';
        };
        const rates = prefs.rates || {};
        const te = new Set(Array.isArray(prefs.transferExpense) ? prefs.transferExpense : []);
        const groupName = (a) => groupLabel(a, prefs.language);
        const eur = (minor, cur, t) => {
            if (cur === 'EUR') return minor / 100;
            if (t && t.atBase != null && t.atBaseCur === 'EUR') return t.atBase / 100;
            if (base === 'EUR' && rates[cur] != null) return Math.round(minor * Number(rates[cur]) * 100 / UNIT(cur)) / 100;
            return '';
        };
        const rows = [];
        const add = (date, acc, cat, sub, note, type, minor, cur, t, yearly) => rows.push({
            __yearly: yearly || '', __opening: !t, __tid: t && t.tid ? t.tid : '',
            Period: new Date(date), Accounts: acc, Category: cat, Subcategory: sub, Note: note,
            EUR: eur(minor, cur, t), 'Income/Expense': type, Amount: minor / UNIT(cur), Currency: cur,
            __memo: t && t.memo ? String(t.memo) : '',
            // The value in the app's base currency at the rate of the record's day
            __atBase: t && t.atBase != null && t.atBaseCur ? t.atBase / UNIT(t.atBaseCur) : null, __atBaseCur: (t && t.atBaseCur) || '',
        });
        txns.sort((a, b) => (a.date || 0) - (b.date || 0));
        if (window.PF_PUBLIC) {
            // Public build: the accounts' starting balances, so balances match PFinance. A transfer
            // in (or out) keeps them out of income and expenses; it sits at the very start of the
            // first record's day, so it adds no empty month to the averages.
            const first = txns.length ? new Date(txns[0].date) : new Date();
            const day0 = new Date(first.getFullYear(), first.getMonth(), first.getDate(), 0, 0, 1).getTime();
            for (const a of accounts.values()) {
                const v = Number(a.initialBalance) || 0;
                if (!v || a.deleted) continue;
                add(day0, a.name, '', '', '', v > 0 ? 'Transfer-In' : 'Transfer-Out', Math.abs(v), a.currency || base, null);
            }
        }
        for (const t of txns) {
            const acc = accounts.get(t.accountId);
            const cur = (acc && acc.currency) || base;
            if (t.type === 'transfer') {
                const dst = accounts.get(t.toAccountId);
                // As PFinance flowOf: a transfer into a «transfer-expense» account (MM) is an expense,
                // one out of it is income, under that account's group like the app's Statistics.
                // Each half keeps its effect on its account's balance.
                const into = te.has(t.toAccountId), outOf = te.has(t.accountId);
                const outType = into && !outOf ? 'Exp.' : 'Transfer-Out', inType = outOf && !into ? 'Income' : 'Transfer-In';
                add(t.date, acc ? acc.name : '', outType === 'Exp.' ? groupName(dst) : (dst ? dst.name : ''), '', t.note || '', outType, t.amount, cur, { ...t, tid: t.id },
                    outType === 'Exp.' ? yearKey(t.date, ['grp:' + groupName(dst), 'acc:' + t.toAccountId]) : '');
                add(t.date, dst ? dst.name : '', inType === 'Income' ? groupName(acc) : (acc ? acc.name : ''), '', t.note || '', inType, t.toAmount != null ? t.toAmount : t.amount, (dst && dst.currency) || cur,
                    inType === 'Income' ? { memo: t.memo, atBase: t.atBase, atBaseCur: t.atBaseCur, tid: t.id } : { memo: t.memo, tid: t.id });
            } else {
                const c = categories.get(t.categoryId);
                const top = c && c.parentId ? categories.get(c.parentId) : c;
                const sub = c && top && c.id !== top.id ? c.name : '';
                add(t.date, acc ? acc.name : '', top ? top.name : '', sub, [t.note, t.partNote].filter(Boolean).join(' · '),
                    t.type === 'income' ? 'Income' : 'Exp.', t.amount, cur, t,
                    yearKey(t.date, [top ? top.id : '', t.categoryId], t.type === 'income' ? 'income' : 'expense'));
            }
        }
        // The record's description (memo) rides along: tags (#word) can stand in the note or the description
        const mapped = rows.map(r => { const m = mapRow(r); if (m && typeof m === 'object') {
            m.memo = r.__memo || '';
            m.yearlyKey = r.__yearly; // counts towards a limit for the whole year, not the monthly budgets
            if (r.__opening) m.opening = true; // an account's starting balance, not a record
            if (r.__tid) m.tid = r.__tid; // both halves of one transfer
            m.atBase = r.__atBase;
            m.atBaseCur = r.__atBaseCur;
            if (m.date) { m.mk = periodKey(m.date); m.mkRaw = null; m.yk = m.mk.slice(0, 4); }
        } return m; }).filter(r => r.date && r.account && r.type && isCode(r.currency) && Number.isFinite(r.amountRaw));
        return { rows: mapped, records: txns.length, signature: `${items.length}|${newest}` };
    }

    /**
     * What the coins now on each account in a coin cost, in minor units of the
     * base currency: Map(account id → { quantity, cost }), cost null when the
     * price of some of them is unknown. The same count as the app's
     * coinProfit (lib/state/app_store.dart, lib/data/coin_cost.dart):
     * the average purchase price, record by record.
     */
    function coinCosts(accounts, txns, base, rates) {
        const lots = new Map();
        const atNow = (minor, cur) => {
            const rate = cur === base ? 1 : Number(rates[cur]);
            return rate > 0 ? Math.round(minor * rate / UNIT(cur) * UNIT(base)) : null;
        };
        for (const a of accounts.values()) {
            if (!PF_COINS[a.currency]) continue;
            const quantity = Number(a.initialBalance) || 0;
            lots.set(a.id, { quantity, cost: quantity <= 0 ? 0 : (a.paid == null ? null : atNow(Number(a.paid), a.paidCur || base)) });
        }
        if (!lots.size) return lots;
        const add = (lot, n, paid) => {
            if (!(n > 0)) return;
            const kept = lot.quantity < 0 ? lot.quantity + n : n; // the first coins only cover what was overspent
            lot.quantity += n;
            if (kept > 0) lot.cost = lot.cost == null || paid == null ? null : lot.cost + paid * kept / n;
        };
        const take = (lot, n) => {
            if (!(n > 0)) return 0;
            const part = lot.cost == null || n > lot.quantity ? null : lot.cost * n / lot.quantity;
            lot.quantity -= n;
            lot.cost = lot.quantity <= 0 ? 0 : (part == null ? null : lot.cost - part); // an emptied account starts anew
            return part;
        };
        const paidWith = (t) => {
            const acc = accounts.get(t.accountId), cur = acc && (acc.currency || base);
            if (cur === base) return Number(t.amount) || 0;
            if (t.atBase != null && t.atBaseCur === base) return Number(t.atBase);
            return !acc || PF_COINS[cur] ? null : atNow(Number(t.amount) || 0, cur); // today's price of a coin says nothing about that day
        };
        const byTime = [...txns].sort((x, y) => ((x.date || 0) - (y.date || 0)) || ((x.updatedAt || 0) - (y.updatedAt || 0)));
        for (const t of byTime) {
            const from = lots.get(t.accountId), to = t.type === 'transfer' ? lots.get(t.toAccountId) : null;
            if (!from && !to) continue;
            const amount = Number(t.amount) || 0;
            if (t.type === 'income') { add(from, amount, 0); continue; } // a gift or a reward: nothing was paid
            const moved = from ? take(from, amount) : null;
            // Between two wallets of one coin the cost goes along
            const same = from && to && accounts.get(t.accountId).currency === accounts.get(t.toAccountId).currency;
            if (to) add(to, t.toAmount != null ? Number(t.toAmount) : amount, same ? moved : paidWith(t));
        }
        return lots;
    }

    /**
     * PFinance budgets and savings goals for the dashboard, in € at the
     * current rates: budgets = { top expense category name: € per month }
     * (this month's amount), incomeBudgets = the same for income, yearly = [{ key, name, limit: € }] the limits for
     * the whole year (rows carry their key as yearlyKey), goals = the dashboard's goal shape plus
     * pf: true, current (saved now), pace (avg growth of the last 3 months)
     * and history (month ends), all as PFinance counts them.
     */
    function toPlan(items, now) {
        items = uniqueNames(widenCoins(items));
        const today = now ? new Date(now) : new Date();
        const accounts = new Map(), categories = new Map(), txns = [], budgets = [];
        let prefs = {}, goals = [];
        for (const it of items) {
            const d = it.data || {};
            const gone = it.deleted || d.deleted === true;
            if (it.kind === 'account' && d.id && !gone) accounts.set(d.id, d);
            else if (it.kind === 'category' && d.id && !gone) categories.set(d.id, d);
            else if (it.kind === 'txn' && d.id && !gone) txns.push(d);
            else if (it.kind === 'budget' && d.id && !gone) budgets.push(d);
            else if (it.kind === 'setting' && it.id === 'prefs' && d.v && typeof d.v === 'object') prefs = d.v;
            else if (it.kind === 'setting' && it.id === 'goals' && Array.isArray(d.v)) goals = d.v;
        }
        const base = prefs.baseCurrency || 'EUR';
        const rates = prefs.rates || {};
        // minor units of [cur] → € with the current rates (PFinance convertNow)
        const eurNow = (minor, cur) => {
            const rf = cur === base ? 1 : Number(rates[cur]);
            const re = base === 'EUR' ? 1 : Number(rates.EUR);
            if (!(rf > 0) || !(re > 0)) return NaN;
            return minor * rf / re / UNIT(cur);
        };
        // Budgets as PFinance's Budget tab shows them (stats_page.dart
        // _budgetRows): base-currency budgets at this month's amount; a top
        // expense category without its own budget gets its subcategories'
        // sum; «Усі витрати» (no category) is the month's total when set.
        const plan = { budgets: {}, incomeBudgets: {}, yearly: [], goals: [], total: 0, budgetHistory: [] };
        pfSetMonthStart(prefs.monthStartDay, prefs.monthStartShift);
        const key = Number(periodKey(today).replace('-', '')); // the accounting month, as the app's Budget tab
        const toEur = (minor) => eurNow(minor, base);
        const topsOf = (type) => [...categories.values()].filter(c => !c.parentId && (c.type || 'expense') === type)
            .sort((a, b) => (Number(a.sort) || 0) - (Number(b.sort) || 0));
        const tops = topsOf('expense');
        // The monthly budgets [mine] of the main categories [tops]: { name: € }
        const byCategory = (tops, mine, yearly) => {
            const out = {};
            for (const c of tops) {
                if (yearly.has(c.id)) continue;
                const own = mine.find(b => b.cat === c.id && b.amount > 0);
                let amount = own ? own.amount : 0;
                if (!own) {
                    const subs = new Set([...categories.values()].filter(x => x.parentId === c.id).map(x => x.id));
                    amount = mine.filter(b => subs.has(b.cat)).reduce((s, b) => s + b.amount, 0);
                }
                const v = toEur(amount);
                if (Number.isFinite(v) && v > 0) out[c.name] = (out[c.name] || 0) + v;
            }
            return out;
        };
        const monthAmounts = (key) => budgets.filter(b => (b.currency || base) === base)
            .map(b => ({ cat: b.categoryId, amount: yearlyIn(b, Math.floor(key / 100)) ? 0 : (Number(inForce(b.months, key) ?? b.amount) || 0) }));
        // The limits for the whole [year], each with the key its records carry (yearlyKey)
        const yearlyOf = (year) => {
            const out = [];
            for (const [k, minor] of yearlyLimits(budgets, categories, accounts, base, prefs.language, year)) {
                const v = toEur(minor);
                const name = k.startsWith('acc:') ? (accounts.get(k.slice(4)) || {}).name : (budgetGroup(k, accounts, prefs.language) || (categories.get(k) || {}).name);
                if (Number.isFinite(v) && v > 0) out.push({ key: k, name: name || '—', limit: v });
            }
            return out;
        };
        // The budgets of the accounting month [key] (YYYYMM): { budgets, total } per month and the
        // year's limits by main category or group (yearly), as PFinance's _budgetRows
        const budgetsIn = (key) => {
            const year = Math.floor(key / 100);
            const out = { budgets: {}, total: 0, yearly: {}, yearlyKeys: yearlyOf(year) };
            const mine = monthAmounts(key);
            const yearly = yearlyLimits(budgets, categories, accounts, base, prefs.language, year);
            for (const [k, minor] of yearly) {
                const v = toEur(minor), c = categories.get(k);
                const name = budgetGroup(k, accounts, prefs.language) || ((c && c.parentId && categories.get(c.parentId)) || c || {}).name;
                if (name && Number.isFinite(v) && v > 0) out.yearly[name] = (out.yearly[name] || 0) + v;
            }
            out.budgets = byCategory(tops, mine, yearly);
            // Transfer-expense budgets, by account (`acc:`) or by group (`grp:`): one row per group,
            // named like the category that toRows gives those transfers.
            for (const b of mine) {
                const g = budgetGroup(String(b.cat || ''), accounts, prefs.language);
                const v = g && !yearly.has('grp:' + g) ? toEur(b.amount) : 0;
                if (Number.isFinite(v) && v > 0) out.budgets[g] = (out.budgets[g] || 0) + v;
            }
            const overall = mine.find(b => b.cat == null && b.amount > 0);
            if (overall) { const v = toEur(overall.amount); if (Number.isFinite(v)) out.total = v; }
            return out;
        };
        const thisMonth = budgetsIn(key);
        plan.budgets = thisMonth.budgets;
        plan.total = thisMonth.total;
        plan.incomeBudgets = byCategory(topsOf('income'), monthAmounts(key), yearlyLimits(budgets, categories, accounts, base, prefs.language, Math.floor(key / 100), 'income'));
        plan.yearly = thisMonth.yearlyKeys;
        plan.budgetOrder = tops.map(c => c.name);
        // Budgets can differ by month: [{ from: 'YYYY-MM', … }], an entry only where they change
        if (budgets.length && txns.length) {
            let first = Infinity, last = key;
            for (const t of txns) if (t.date) {
                const k = Number(periodKey(new Date(t.date)).replace('-', ''));
                first = Math.min(first, k);
                last = Math.max(last, k);
            }
            last = Math.max(last, Math.floor(key / 100) * 100 + 12); // the rest of this year too
            let before = '';
            for (let k = Math.min(Math.floor(first / 100) * 100 + 1, key), guard = 0; k <= last && guard < 1200; k = k % 100 === 12 ? k + 89 : k + 1, guard++) {
                const b = budgetsIn(k), s = JSON.stringify(b);
                if (s === before) continue;
                before = s;
                plan.budgetHistory.push({ from: `${Math.floor(k / 100)}-${String(k % 100).padStart(2, '0')}`, ...b });
            }
        }
        const balanceAt = (a, end) => { // end: ms, exclusive
            let v = Number(a.initialBalance) || 0;
            for (const t of txns) {
                if (end != null && !((t.date || 0) < end)) continue;
                if (t.accountId === a.id) v += t.type === 'income' ? t.amount : -t.amount;
                if (t.type === 'transfer' && t.toAccountId === a.id) v += t.toAmount != null ? t.toAmount : t.amount;
            }
            return v;
        };
        const iso = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
        const first = txns.reduce((m, t) => Math.min(m, t.date || Infinity), Infinity);
        for (const g of goals) {
            if (!g || !g.id) continue;
            const cur = g.currency || base;
            const accs = (g.accountIds || []).map(id => accounts.get(id)).filter(Boolean);
            const saved = (end) => accs.reduce((s, a) => s + eurNow(balanceAt(a, end), a.currency || base), eurNow(Number(g.manual) || 0, cur));
            const current = saved(null);
            const back = new Date(today.getFullYear(), today.getMonth() - 3, today.getDate() + 1).getTime(); // the end of that day, as PFinance
            const history = [];
            for (let i = 24; i >= 1; i--) {
                const end = new Date(today.getFullYear(), today.getMonth() - i + 1, 1).getTime(); // the start of the next month
                if (end <= first) continue;
                history.push({ t: end - 1000, assets: saved(end) });
            }
            // What to put aside per month and how far behind the straight line from the goal's first
            // day to its date it is: PFinance goalPace (lib/state/app_store.dart)
            const amount = Math.max(0, eurNow(Number(g.amount) || 0, cur)), left = Math.max(0, amount - current);
            let perMonth = null, behind = null;
            if (g.deadline && left > 0) {
                const d = new Date(g.deadline), made = new Date(g.created || today.getTime());
                perMonth = left / Math.max(1, (d.getFullYear() - today.getFullYear()) * 12 + d.getMonth() - today.getMonth());
                behind = 0;
                if (d > made) {
                    const part = Math.min(1, Math.max(0, (today - made) / (d - made)));
                    const start = Math.min(amount, saved(new Date(made.getFullYear(), made.getMonth(), made.getDate() + 1).getTime()));
                    behind = Math.max(0, start + (amount - start) * part - current);
                }
            }
            plan.goals.push({
                id: 'pf-' + g.id, pf: true,
                name: `${g.emoji ? g.emoji + ' ' : ''}${g.name || ''}`.trim(),
                amount,
                date: g.deadline ? iso(g.deadline) : '',
                base: 'pf',
                current,
                pace: accs.length ? (current - saved(back)) / 3 : null,
                history,
                perMonth, behind,
                reached: amount > 0 && current >= amount - 0.005, // it follows the balance, as goalReached in the app
            });
        }
        plan.goals.sort((a, b) => (a.reached ? 1 : 0) - (b.reached ? 1 : 0));
        // In the order of PFinance's Accounts tab: groups in the order they first appear, accounts by sort inside
        const bySort = [...accounts.values()].sort((a, b) => (Number(a.sort) || 0) - (Number(b.sort) || 0));
        const groupOf = (a) => (String(a.group || '').trim() || 'kind:' + (a.kind || 'other'));
        const groupRank = new Map();
        for (const a of bySort) if (!a.archived && !groupRank.has(groupOf(a))) groupRank.set(groupOf(a), groupRank.size);
        // An account in a coin: { cost, profit } in €, as under its value in the app; null when unknown
        const lots = coinCosts(accounts, txns, base, rates);
        const coinProfit = (a) => {
            const lot = lots.get(a.id), rate = Number(rates[a.currency]);
            if (!lot || lot.cost == null || !(lot.quantity > 0) || !(rate > 0)) return null;
            const cost = Math.round(lot.cost), value = Math.round(lot.quantity * rate / UNIT(a.currency) * UNIT(base));
            const p = { cost: toEur(cost), profit: toEur(value - cost) };
            return Number.isFinite(p.cost) && Number.isFinite(p.profit) ? p : null;
        };
        plan.accounts = bySort.map((a, i) => ({ a, i })).sort((x, y) => ((groupRank.get(groupOf(x.a)) ?? 999) - (groupRank.get(groupOf(y.a)) ?? 999)) || (x.i - y.i)).map(x => x.a)
            .map(a => ({ id: a.id, name: a.name || '', kind: a.kind || 'other', group: String(a.group || '').trim(), currency: a.currency || base, archived: !!a.archived, includeInTotal: a.includeInTotal !== false, coinProfit: coinProfit(a) }));
        plan.base = base;
        pfHome.code = base;
        plan.monthStartDay = prefs.monthStartDay;
        plan.monthStartShift = prefs.monthStartShift;
        // PFinance's own rates (1 unit = rate × base), so the dashboard converts as the app does.
        plan.rates = {};
        for (const [k, v] of Object.entries(prefs.rates || {})) {
            const n = Number(v);
            if (isCode(k) && Number.isFinite(n) && n > 0) plan.rates[k] = n;
        }
        plan.ratesUpdated = Number(prefs.ratesUpdated) || null;
        return plan;
    }

    window.PFinanceCloud = Object.freeze({ readLocal, watchLocal, startAppSync, toRows, toPlan, appUrl, webAppOpen, appDataGone: () => dbGone, hasCodeError: () => !!codeError });

    // ---- Notice shown while there is no PFinance data in this browser ----------------
    const CSS = `
    .pfc-back{position:fixed;inset:0;z-index:90;background:rgba(5,6,10,.55);display:flex;align-items:flex-start;justify-content:center;padding:72px 16px 16px}
    :root[data-theme="light"] .pfc-back{background:rgba(240,244,250,.6)}
    .pfc{width:min(420px,100%);background:var(--panel-2,#16181f);color:var(--text,#f4f4f5);border:1px solid var(--border,#2a2d36);border-radius:16px;padding:18px 18px 14px;font-family:var(--font-sans,inherit);box-shadow:0 18px 50px rgba(0,0,0,.35)}
    .pfc h2{margin:0 0 6px;font-size:17px;font-weight:700;display:flex;align-items:center;gap:8px}
    .pfc p{margin:6px 0;font-size:13px;line-height:1.45;color:var(--muted,#a1a1aa)}
    .pfc-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:flex-end}
    .pfc-btn{border-radius:999px;padding:8px 16px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;border:1px solid var(--accent);background:transparent;color:var(--accent)}
    .pfc-btn.is-main{background:var(--accent);color:#0b0c10}
    .pfc-btn{text-decoration:none;display:inline-block}
    .pfc-btn:disabled{opacity:.5;cursor:default}
    .pfc h3{margin:14px 0 4px;font-size:14px;font-weight:700}
    .pfc-code{display:flex;gap:8px;margin:8px 0 2px}
    .pfc-code input{flex:1;min-width:0;border-radius:999px;border:1px solid var(--border,#2a2d36);background:transparent;color:inherit;padding:8px 14px;font:inherit;font-size:16px;font-weight:700;letter-spacing:3px;text-transform:uppercase}
    .pfc-code input:focus{outline:none;border-color:var(--accent)}
    .pfc p.pfc-err{color:var(--danger,#f87171)}`;

    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    const TXT = {
        uk: { title: 'Тут будуть дані з PFinance', p1: 'Дашборд показує записи, рахунки, бюджети й цілі застосунку PFinance. У цьому браузері їх поки немає.', p2: 'Відкрий застосунок і внеси записи. Якщо ведеш облік на телефоні, увійди тим самим акаунтом у «Більше → Синхронізація», і дані з телефона з’являться тут самі.', open: 'Відкрити застосунок', close: 'Закрити', codeH: "Код з телефона", codeP: "На телефоні відкрий «Більше → Дашборд», натисни «Старт» і введи тут код. Компʼютер отримає ті самі дані без email і пароля.", codePh: "Код", connect: "Підключити", connecting: "Підключаю…", or_: "Або:", e_invalid: "Код не підходить або вже не діє. Натисни «Старт» на телефоні ще раз.", e_has_data: "У цьому браузері вже є записи застосунку PFinance. Відкрий застосунок і ввімкни синхронізацію своїм акаунтом.", e_disabled: "Підключення кодом ще не ввімкнено на сервері PFinance.", e_network: "Немає звʼязку з сервером. Перевір інтернет і спробуй ще раз.", e_error: "Не вдалося підключити. Спробуй ще раз." },
        de: { title: 'Hier erscheinen deine Daten aus PFinance', p1: 'Das Dashboard zeigt Buchungen, Konten, Budgets und Ziele der App PFinance. In diesem Browser gibt es sie noch nicht.', p2: 'Öffne die App und erfasse Buchungen. Führst du sie auf dem Handy, melde dich mit demselben Konto unter „Mehr → Synchronisierung“ an, dann erscheinen die Daten vom Handy hier von selbst.', open: 'App öffnen', close: 'Schließen', codeH: "Code vom Handy", codeP: "Öffne am Handy „Mehr → Dashboard“, tippe auf „Start“ und gib hier den Code ein. Der Computer erhält dieselben Daten ohne E-Mail und Passwort.", codePh: "Code", connect: "Verbinden", connecting: "Verbinde…", or_: "Oder:", e_invalid: "Der Code passt nicht oder gilt nicht mehr. Tippe am Handy noch einmal auf „Start“.", e_has_data: "Dieser Browser hat schon Buchungen der App PFinance. Öffne die App und schalte die Synchronisierung mit deinem Konto ein.", e_disabled: "Die Verbindung per Code ist auf dem PFinance-Server noch nicht eingeschaltet.", e_network: "Keine Verbindung zum Server. Prüfe das Internet und versuche es noch einmal.", e_error: "Verbinden fehlgeschlagen. Versuche es noch einmal." },
        en: { title: 'Your PFinance data will appear here', p1: 'The dashboard shows the records, accounts, budgets and goals of the PFinance app. This browser has none yet.', p2: 'Open the app and add records. If you keep them on your phone, sign in with the same account in “More → Sync” and the data from the phone appears here by itself.', open: 'Open the app', close: 'Close', codeH: "Code from the phone", codeP: "On the phone open “More → Dashboard”, press “Start” and enter the code here. The computer gets the same data without e-mail or password.", codePh: "Code", connect: "Connect", connecting: "Connecting…", or_: "Or:", e_invalid: "The code does not fit or no longer works. Press “Start” on the phone again.", e_has_data: "This browser already has records of the PFinance app. Open the app and turn on sync with your account.", e_disabled: "Connecting with a code is not turned on on the PFinance server yet.", e_network: "No connection to the server. Check the internet and try again.", e_error: "Could not connect. Try again." },
        pl: { title: 'Tu pojawią się dane z PFinance', p1: 'Pulpit pokazuje zapisy, konta, budżety i cele aplikacji PFinance. W tej przeglądarce jeszcze ich nie ma.', p2: 'Otwórz aplikację i dodaj zapisy. Jeśli prowadzisz je na telefonie, zaloguj się tym samym kontem w „Więcej → Synchronizacja”, a dane z telefonu pojawią się tu same.', open: 'Otwórz aplikację', close: 'Zamknij', codeH: "Kod z telefonu", codeP: "Na telefonie otwórz „Więcej → Pulpit”, naciśnij „Start” i wpisz tu kod. Komputer dostanie te same dane bez e-maila i hasła.", codePh: "Kod", connect: "Połącz", connecting: "Łączę…", or_: "Albo:", e_invalid: "Kod nie pasuje albo już nie działa. Naciśnij „Start” na telefonie jeszcze raz.", e_has_data: "Ta przeglądarka ma już zapisy aplikacji PFinance. Otwórz aplikację i włącz synchronizację swoim kontem.", e_disabled: "Łączenie kodem nie jest jeszcze włączone na serwerze PFinance.", e_network: "Brak połączenia z serwerem. Sprawdź internet i spróbuj ponownie.", e_error: "Nie udało się połączyć. Spróbuj ponownie." },
        es: { title: 'Aquí aparecerán tus datos de PFinance', p1: 'El panel muestra los registros, cuentas, presupuestos y objetivos de la app PFinance. En este navegador aún no hay ninguno.', p2: 'Abre la app y añade registros. Si los llevas en el móvil, inicia sesión con la misma cuenta en «Más → Sincronización» y los datos del móvil aparecerán aquí solos.', open: 'Abrir la app', close: 'Cerrar', codeH: "Código del teléfono", codeP: "En el teléfono abre «Más → Panel», pulsa «Iniciar» e introduce aquí el código. El ordenador recibe los mismos datos sin e-mail ni contraseña.", codePh: "Código", connect: "Conectar", connecting: "Conectando…", or_: "O bien:", e_invalid: "El código no vale o ya no funciona. Pulsa «Iniciar» en el teléfono otra vez.", e_has_data: "Este navegador ya tiene registros de la app PFinance. Abre la app y activa la sincronización con tu cuenta.", e_disabled: "La conexión con código aún no está activada en el servidor de PFinance.", e_network: "Sin conexión con el servidor. Revisa internet y vuelve a intentarlo.", e_error: "No se pudo conectar. Vuelve a intentarlo." },
        fr: { title: 'Tes données PFinance apparaîtront ici', p1: 'Le tableau de bord affiche les opérations, comptes, budgets et objectifs de l’application PFinance. Ce navigateur n’en a pas encore.', p2: 'Ouvre l’application et ajoute des opérations. Si tu les tiens sur ton téléphone, connecte-toi avec le même compte dans « Plus → Synchronisation » et les données du téléphone apparaîtront ici toutes seules.', open: 'Ouvrir l’application', close: 'Fermer', codeH: "Code du téléphone", codeP: "Sur le téléphone, ouvre « Plus → Tableau de bord », appuie sur « Démarrer » et saisis le code ici. L’ordinateur reçoit les mêmes données sans e-mail ni mot de passe.", codePh: "Code", connect: "Connecter", connecting: "Connexion…", or_: "Ou :", e_invalid: "Le code ne convient pas ou ne fonctionne plus. Appuie à nouveau sur « Démarrer » sur le téléphone.", e_has_data: "Ce navigateur contient déjà des opérations de l’application PFinance. Ouvre l’application et active la synchronisation avec ton compte.", e_disabled: "La connexion par code n’est pas encore activée sur le serveur PFinance.", e_network: "Pas de connexion au serveur. Vérifie internet et réessaie.", e_error: "Connexion impossible. Réessaie." },
        it: { title: 'Qui compariranno i tuoi dati di PFinance', p1: 'La dashboard mostra movimenti, conti, budget e obiettivi dell’app PFinance. In questo browser non ce ne sono ancora.', p2: 'Apri l’app e aggiungi movimenti. Se li tieni sul telefono, accedi con lo stesso account in «Altro → Sincronizzazione» e i dati del telefono compariranno qui da soli.', open: 'Apri l’app', close: 'Chiudi', codeH: "Codice dal telefono", codeP: "Sul telefono apri «Altro → Dashboard», premi «Avvia» e inserisci qui il codice. Il computer riceve gli stessi dati senza e-mail né password.", codePh: "Codice", connect: "Collega", connecting: "Collego…", or_: "Oppure:", e_invalid: "Il codice non va o non vale più. Premi di nuovo «Avvia» sul telefono.", e_has_data: "Questo browser ha già movimenti dell’app PFinance. Apri l’app e attiva la sincronizzazione con il tuo account.", e_disabled: "Il collegamento con codice non è ancora attivo sul server PFinance.", e_network: "Nessuna connessione al server. Controlla internet e riprova.", e_error: "Collegamento non riuscito. Riprova." },
    };

    /** Why the app could not connect with the code ("?pcerr=…" it came back with), once. */
    function takeCodeError() {
        try {
            const u = new URL(location.href);
            const e = u.searchParams.get('pcerr');
            if (!e) return '';
            u.searchParams.delete('pcerr');
            history.replaceState(null, '', u.pathname + u.search + u.hash);
            return e;
        } catch (_) { return ''; }
    }
    const codeError = takeCodeError();

    /** The app connects this browser with the code from the phone, then comes back here. */
    const connectUrl = (code) => new URL('../?pc=' + encodeURIComponent(code), location.href).href;

    function PFinanceCloudDialog({ isVisible, onClose, lang }) {
        const [code, setCode] = React.useState('');
        const [busy, setBusy] = React.useState(false);
        if (!isVisible) return null;
        const T = TXT[lang] || TXT.en;
        const h = React.createElement;
        const clean = code.replace(/\s+/g, '').toUpperCase();
        const err = codeError ? (T['e_' + codeError] || T.e_error) : '';
        const submit = (e) => {
            e.preventDefault();
            if (clean.length < 4 || busy) return;
            setBusy(true);
            location.assign(connectUrl(clean));
        };
        return h('div', { className: 'pfc-back', onMouseDown: (e) => { if (e.target === e.currentTarget) onClose(); } },
            h('div', { className: 'pfc', role: 'dialog', 'aria-modal': 'true', 'aria-label': T.title },
                h('h2', null, T.title),
                h('p', null, T.p1),
                h('h3', null, T.codeH),
                h('p', null, T.codeP),
                h('form', { className: 'pfc-code', onSubmit: submit },
                    h('input', { value: code, onChange: (e) => setCode(e.target.value), placeholder: T.codePh, 'aria-label': T.codePh, maxLength: 12, autoComplete: 'off', autoCapitalize: 'characters', spellCheck: false, autoFocus: true }),
                    h('button', { type: 'submit', className: 'pfc-btn is-main', disabled: clean.length < 4 || busy }, busy ? T.connecting : T.connect)),
                err ? h('p', { className: 'pfc-err', role: 'alert' }, err) : null,
                webAppOpen ? h('h3', null, T.or_) : null,
                webAppOpen ? h('p', null, T.p2) : null,
                h('div', { className: 'pfc-btns' },
                    h('button', { type: 'button', className: 'pfc-btn', onClick: onClose }, T.close),
                    webAppOpen ? h('a', { className: 'pfc-btn', href: appUrl() }, T.open) : null)));
    }
    window.PFinanceCloudDialog = PFinanceCloudDialog;

})();

"use strict";
/* PF dashboard: its settings in the PFinance account (supabase/006_dashboard_settings.sql).
   The dashboard keeps its settings in this browser (localStorage) as before. While the browser is
   connected to the account they are also saved there, and another computer takes them from there.
   Only the settings are written; the data of the app stays read only.
   Loaded before app.js; shares global scope with the other js/ files. */
(function () {
    // The same public address and key as lib/data/sync_api.dart
    const URL_RPC = 'https://oxfozrvkyscuhmhtqaka.supabase.co/rest/v1/rpc/';
    const KEY = 'sb_publishable_7AdGD_DrhsIjU4yyGBrVmg_TDXJ0UtB';

    // What goes along: everything chosen in the dashboard. Not here: the language (always the app's), amounts
    // hidden right now with P (a matter of the screen they are on), rates and copies of the app's data.
    const KEYS = new Set([
        'pf_settings_v1', 'pf_acc_names', 'pf_theme', 'pf_baseCcy', 'pf_ccyPicked',
        'pf_cards_stacked', 'pf_goal_collapsed', 'pf_assets_collapsed', 'pf_kpi_show_savings_rate',
        'pf_goalActive', 'pf_crypto_settings_v1', 'pf_assets_avail_inc',
        'pf_filterYears', 'pf_filterMonths', 'pf_filterAccount', 'pf_filterCategory', 'pf_filterSubcategory', 'pf_filterNote',
    ]);
    const isKey = (k) => KEYS.has(k) || /^pf_view_[A-Za-z0-9_]{1,50}$/.test(k); // usePfSaved (ui.js)
    // { user, base }: whose settings these are and how they were in the account at the last exchange
    const STATE = 'pf_account_settings';

    function readState() {
        try {
            const s = JSON.parse(localStorage.getItem(STATE) || 'null');
            return s && typeof s.user === 'string' && s.base && typeof s.base === 'object' ? s : null;
        } catch (e) { return null; }
    }
    function writeState(s) {
        try { if (s) localStorage.setItem(STATE, JSON.stringify(s)); else localStorage.removeItem(STATE); } catch (e) { }
    }
    /** The settings in this browser. Cards and savings nobody has touched are left out, so a new computer does not bring its defaults. */
    function readMine(base) {
        const out = {};
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (isKey(k)) out[k] = localStorage.getItem(k);
            }
        } catch (e) { }
        if (out.pf_settings_v1 === JSON.stringify(pfSettingsDefaults()) && !('pf_settings_v1' in base)) delete out.pf_settings_v1;
        return out;
    }
    const changesSince = (base, mine) => {
        const out = {};
        for (const k of new Set([...Object.keys(base), ...Object.keys(mine)])) if (mine[k] !== base[k]) out[k] = mine[k] === undefined ? null : mine[k];
        return out;
    };

    // Changed here but not in the account yet when the dashboard was opened (it was offline, or closed at once)
    const before = readState();
    const unsent = new Set(before ? Object.keys(changesSince(before.base, readMine(before.base))) : []);

    let session = null;   // { user, access, expires } of the app, null while not connected
    let off = false;      // the server has no place for the settings (006 was not run)
    let pulled = false;   // the account's settings were taken since the dashboard was opened or came back to the front
    let busy = false;
    let touched = 0;      // when the person last did something here
    let hiddenAt = 0;
    let timer = null;

    const usable = () => !off && session && session.expires > Date.now() + 5000;

    async function rpc(name, body, keepalive) {
        const res = await fetch(URL_RPC + name, {
            method: 'POST', keepalive: !!keepalive, body: JSON.stringify(body),
            headers: { apikey: KEY, Authorization: 'Bearer ' + session.access, 'Content-Type': 'application/json' },
        });
        if (res.status === 404) off = true;
        if (!res.ok) throw new Error('settings ' + res.status);
        const text = await res.text();
        return text ? JSON.parse(text) : null;
    }

    async function push(user, changes, keepalive) {
        if (!Object.keys(changes).length) return;
        await rpc('save_dashboard_settings', { changes }, keepalive);
        const s = readState();
        if (!s || s.user !== user) return;
        for (const [k, v] of Object.entries(changes)) { if (v === null) delete s.base[k]; else s.base[k] = v; }
        writeState(s);
    }

    /** Not now: a window is open, something is being typed or was clicked a moment ago. */
    function inUse() {
        const el = document.activeElement;
        return Date.now() - touched < 2000 || [...document.querySelectorAll('[role="dialog"]')].some(d => !d.closest('[aria-hidden="true"]')) || !!(el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    }

    async function pull() {
        const user = session.user;
        const server = await rpc('load_dashboard_settings', {});
        if (!server || typeof server !== 'object' || !session || session.user !== user) return; // no longer connected
        const state = readState();
        const known = !!state && state.user === user;
        const base = known ? state.base : {};
        const mine = readMine(base);
        const next = {}, take = {}, send = {};
        for (const k of new Set([...Object.keys(server), ...Object.keys(mine), ...Object.keys(base)])) {
            if (!isKey(k)) continue;
            const s = server[k], m = mine[k], b = base[k];
            if (s !== undefined) next[k] = s;
            if (s === m) continue;
            // Changed in both places: the person's own change here is the newer one; what the dashboard
            // filled in by itself (a default, a renamed account) gives way to the account.
            const own = b !== undefined && m !== b && (unsent.has(k) || touched > 0);
            if (s === b || own) send[k] = m === undefined ? null : m;
            else take[k] = s;
        }
        if (Object.keys(take).length && inUse()) return; // tried again in a moment
        pulled = true;
        unsent.clear();
        for (const [k, v] of Object.entries(take)) { if (v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, v); }
        writeState({ user, base: next });
        if (Object.keys(take).some(k => k !== 'pf_acc_names')) {
            const wasPrivate = window.__pfSettings.privacyOnStart;
            window.__pfSettings = pfReadSettings();
            if (window.__pfSettings.privacyOnStart && !wasPrivate) pfSetPrivacy(true);
            window.pfMount(); // drawn anew with these settings
        }
        await push(user, send);
    }

    async function run() {
        clearTimeout(timer);
        if (busy || !usable()) return;
        busy = true;
        try {
            if (!pulled) {
                if (!inUse()) await pull();
                if (!pulled && usable()) later(3000);
            } else {
                const s = readState();
                if (s && s.user === session.user) await push(s.user, changesSince(s.base, readMine(s.base)));
            }
        } catch (e) {
            // No connection: the next look at the app's data (every minute) tries again
        } finally {
            busy = false;
        }
    }
    function later(ms) { clearTimeout(timer); timer = setTimeout(run, ms); }

    /** Connected, but without any accounts: still on their way, or this computer was disconnected on the phone. */
    async function checkGone(onGone) {
        if (busy || !usable()) return;
        busy = true;
        try {
            if (await rpc('load_dashboard_settings', {}) === null) {
                writeState(null);
                onGone();
            }
        } catch (e) { } finally { busy = false; }
    }

    /** Called with the app's data each time the dashboard has read it (readLocal). [onGone]: this computer is no longer connected. */
    function follow(local, onGone) {
        if (!local) return;
        if (!local.session) {
            // Disconnected: at the next connection the account's settings count, not what is left here
            session = null;
            pulled = false;
            writeState(null);
            return;
        }
        if (session && session.user !== local.session.user) pulled = false;
        session = local.session;
        if (local.items.some(it => it.kind === 'account' && !it.deleted)) run();
        else checkGone(onGone); // cards and savings accounts cannot be matched yet
    }

    for (const type of ['pointerdown', 'keydown']) window.addEventListener(type, (e) => { if (e.isTrusted) touched = Date.now(); }, true);
    for (const type of ['pointerup', 'keyup', 'change']) window.addEventListener(type, () => { if (pulled) later(1500); }, true);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            if (hiddenAt && Date.now() - hiddenAt > 30000) { pulled = false; touched = 0; run(); }
            return;
        }
        hiddenAt = Date.now();
        // Leaving: send what is not sent yet
        const s = readState();
        if (pulled && usable() && s && s.user === session.user) push(s.user, changesSince(s.base, readMine(s.base)), true).catch(() => { });
    });

    window.PFAccountSettings = Object.freeze({ follow });
})();

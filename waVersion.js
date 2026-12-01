import { fetchLatestWaWebVersion, fetchLatestBaileysVersion } from '@whiskeysockets/baileys';

// Stale WA version => 405 Connection Failure. Try live WA Web version first.
export async function getWaVersion() {
    try {
        const r = await fetchLatestWaWebVersion({});
        if (r?.version && !r.error) return r.version;
    } catch {}
    try {
        const r = await fetchLatestBaileysVersion();
        if (r?.version) return r.version;
    } catch {}
    return undefined; // Baileys built-in default
}

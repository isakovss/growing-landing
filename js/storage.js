export function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
    } catch (err) {
        return fallback;
    }
}

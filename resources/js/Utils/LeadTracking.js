const ATTRIBUTION_STORAGE_KEY = "ngs_attribution_params";
const ATTRIBUTION_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "fbclid",
    "gclid",
];

const getCookieValue = (name) => {
    if (typeof document === "undefined" || !document.cookie) return "";
    const prefix = `${name}=`;
    const parts = document.cookie.split(";");
    for (let i = 0; i < parts.length; i++) {
        const cookie = parts[i].trim();
        if (cookie.startsWith(prefix)) {
            try {
                return decodeURIComponent(cookie.substring(prefix.length));
            } catch (e) {
                return cookie.substring(prefix.length);
            }
        }
    }
    return "";
};

export const getLeadAttribution = () => {
    const result = {
        pagina: typeof window !== "undefined" ? window.location.href : "",
        utm_source: "",
        utm_medium: "",
        utm_campaign: "",
        utm_content: "",
        utm_term: "",
        fbclid: "",
        gclid: "",
        fbc: getCookieValue("_fbc"),
        fbp: getCookieValue("_fbp"),
    };

    if (typeof window === "undefined") return result;

    let stored = {};
    try {
        stored =
            JSON.parse(
                sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY) ||
                    localStorage.getItem(ATTRIBUTION_STORAGE_KEY) ||
                    "{}",
            ) || {};
    } catch (e) {
        stored = {};
    }

    const params = new URLSearchParams(window.location.search);
    let updated = false;

    ATTRIBUTION_KEYS.forEach((key) => {
        const fromUrl = params.get(key);
        if (fromUrl !== null && fromUrl !== "") {
            stored[key] = fromUrl;
            updated = true;
        }
        result[key] = typeof stored[key] === "string" ? stored[key] : "";
    });

    if (updated) {
        const serialized = JSON.stringify(stored);
        try {
            sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, serialized);
        } catch (e) {}
        try {
            localStorage.setItem(ATTRIBUTION_STORAGE_KEY, serialized);
        } catch (e) {}
    }

    return result;
};

export default getLeadAttribution;

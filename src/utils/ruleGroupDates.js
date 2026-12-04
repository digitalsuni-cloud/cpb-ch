/** Format a Date as local YYYY-MM-01 (first day of its month). */
const formatMonthFirst = (date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    return `${yyyy}-${mm}-01`;
};

/** Return the 1st of the current month in YYYY-MM-DD format. */
export const getCurrentMonthFirst = (referenceDate = new Date()) =>
    formatMonthFirst(new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1));

/** Return the 1st of the month 12 months ago in YYYY-MM-DD format. */
export const getLast12MonthsFirst = (referenceDate = new Date()) =>
    formatMonthFirst(new Date(referenceDate.getFullYear(), referenceDate.getMonth() - 12, 1));

/**
 * Resolve an imported RuleGroup's startDate.
 * Preserves an existing startDate; otherwise defaults to the 1st of 12 months ago
 * (clamped to the 1st of endDate's month if endDate is earlier so startDate <= endDate).
 */
export const resolveImportedStartDate = (rawStartDate, endDate = '', referenceDate = new Date()) => {
    const trimmed = typeof rawStartDate === 'string' ? rawStartDate.trim() : '';
    if (trimmed) return trimmed;

    const fallback = getLast12MonthsFirst(referenceDate);
    const trimmedEnd = typeof endDate === 'string' ? endDate.trim() : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmedEnd) && trimmedEnd < fallback) {
        return `${trimmedEnd.slice(0, 7)}-01`;
    }
    return fallback;
};

/** Return true when a rule group has user-configured data beyond an empty skeleton. */
export const isConfiguredRuleGroup = (group) => Boolean(
    group &&
    (group.endDate ||
        group.payerAccounts ||
        group.rules?.some(r => r.name || r.adjustment))
);

/**
 * Backfill missing startDate on any configured rule group.
 * Returns the original array reference when no group needs updating.
 */
export const fillMissingStartDates = (ruleGroups = [], referenceDate = new Date()) => {
    let changed = false;
    const next = ruleGroups.map(g => {
        if ((!g.startDate || !g.startDate.trim()) && isConfiguredRuleGroup(g)) {
            changed = true;
            return { ...g, startDate: resolveImportedStartDate(g.startDate, g.endDate, referenceDate) };
        }
        return g;
    });
    return changed ? next : ruleGroups;
};

/** Return true when the pricebook workspace contains user-entered or imported data. */
export const hasPriceBookData = (priceBook, referenceDate = new Date()) => {
    const groups = priceBook?.ruleGroups || [];
    if (groups.length > 1) return true;
    const currentMonthFirst = getCurrentMonthFirst(referenceDate);
    return groups.some(g =>
        Boolean(
            g.endDate ||
            g.payerAccounts ||
            g.enabled === 'false' ||
            (g.startDate && g.startDate !== currentMonthFirst) ||
            g.rules?.some(r => r.name || r.adjustment)
        )
    );
};

/** Count non-comment <RuleGroup> elements in an XML specification string. */
export const countRuleGroupsInXml = (xml) => {
    if (!xml || typeof xml !== 'string') return 0;
    const withoutComments = xml.replace(/<!--[\s\S]*?-->/g, '');
    const matches = withoutComments.match(/<RuleGroup(?:\s|>|\/)/gi);
    return matches ? matches.length : 0;
};

const buildValidDate = (year, month, day) => {
    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return null;
    const d = new Date(year, month - 1, day);
    if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
    return d;
};

/**
 * Parse a user-typed date string into YYYY-MM-DD, or null if incomplete/invalid.
 * Supports DD/MM/YYYY (or D/M/YYYY, DD-MM-YYYY, DD.MM.YYYY), YYYY-MM-DD, and DDMMYYYY.
 */
export const parseTypedDate = (raw) => {
    if (typeof raw !== 'string') return null;
    const s = raw.trim();
    if (!s) return null;

    let d = null;
    let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (m) {
        d = buildValidDate(Number(m[1]), Number(m[2]), Number(m[3]));
    } else if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))) {
        d = buildValidDate(Number(m[3]), Number(m[2]), Number(m[1]));
    } else if ((m = s.match(/^(\d{2})(\d{2})(\d{4})$/))) {
        d = buildValidDate(Number(m[3]), Number(m[2]), Number(m[1]));
    }

    if (!d) return null;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/**
 * Compute viewport-aware popup coordinates, flipping above the trigger when
 * space below is insufficient and clamping within viewport margins.
 */
export const computePopupPosition = ({
    triggerRect,
    popupWidth,
    popupHeight,
    viewportWidth,
    viewportHeight,
    gap = 4,
    margin = 8
}) => {
    const spaceBelow = viewportHeight - triggerRect.bottom - margin;
    const spaceAbove = triggerRect.top - margin;
    const placeBelow = spaceBelow >= popupHeight + gap || spaceBelow >= spaceAbove;

    let top = placeBelow
        ? triggerRect.bottom + gap
        : triggerRect.top - popupHeight - gap;

    top = Math.max(margin, Math.min(top, Math.max(margin, viewportHeight - popupHeight - margin)));
    const left = Math.max(margin, Math.min(triggerRect.left, Math.max(margin, viewportWidth - popupWidth - margin)));

    return { top, left, placement: placeBelow ? 'bottom' : 'top' };
};

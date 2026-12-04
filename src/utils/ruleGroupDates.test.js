import assert from 'node:assert';
import {
    getCurrentMonthFirst,
    getLast12MonthsFirst,
    resolveImportedStartDate,
    isConfiguredRuleGroup,
    hasPriceBookData,
    countRuleGroupsInXml,
    parseTypedDate,
    computePopupPosition,
    fillMissingStartDates
} from './ruleGroupDates.js';

// 1. Current month 1st formatting across month/year boundaries
assert.strictEqual(getCurrentMonthFirst(new Date(2026, 11, 4)), '2026-12-01');
assert.strictEqual(getCurrentMonthFirst(new Date(2026, 0, 31)), '2026-01-01');
assert.strictEqual(getCurrentMonthFirst(new Date(2024, 1, 29)), '2024-02-01');

// 2. Last 12 months 1st formatting (no day-of-month rollover bugs)
assert.strictEqual(getLast12MonthsFirst(new Date(2026, 11, 4)), '2025-12-01');
assert.strictEqual(getLast12MonthsFirst(new Date(2026, 2, 31)), '2025-03-01');
assert.strictEqual(getLast12MonthsFirst(new Date(2026, 0, 15)), '2025-01-01');

// 3. Imported RuleGroup startDate resolution
const ref = new Date(2026, 11, 4); // 2026-12-04
assert.strictEqual(resolveImportedStartDate('2026-02-01', '2026-02-28', ref), '2026-02-01');
assert.strictEqual(resolveImportedStartDate('', '', ref), '2025-12-01');
assert.strictEqual(resolveImportedStartDate('   ', '', ref), '2025-12-01');
assert.strictEqual(resolveImportedStartDate(null, '2026-02-28', ref), '2025-12-01');
assert.strictEqual(resolveImportedStartDate('', '2024-05-31', ref), '2024-05-01');

// 4. Empty skeleton vs configured rule group & workspace checks
const currentFirst = getCurrentMonthFirst(ref);
const emptySkeletonGroup = {
    startDate: currentFirst,
    endDate: '',
    payerAccounts: '',
    enabled: 'true',
    rules: [{ name: '', adjustment: '' }]
};
assert.strictEqual(isConfiguredRuleGroup(emptySkeletonGroup), false);
assert.strictEqual(hasPriceBookData({ ruleGroups: [emptySkeletonGroup] }, ref), false);
assert.strictEqual(hasPriceBookData({ ruleGroups: [{ ...emptySkeletonGroup, startDate: '' }] }, ref), false);

const withRule = { ...emptySkeletonGroup, rules: [{ name: 'Discount', adjustment: '10' }] };
assert.strictEqual(isConfiguredRuleGroup(withRule), true);
assert.strictEqual(hasPriceBookData({ ruleGroups: [withRule] }, ref), true);

// Configured group with cleared startDate still counts as configured and gets backfilled
const withClearedStart = { ...withRule, startDate: '' };
assert.strictEqual(isConfiguredRuleGroup(withClearedStart), true);
const filled = fillMissingStartDates([withClearedStart, emptySkeletonGroup], ref);
assert.strictEqual(filled[0].startDate, '2025-12-01');
assert.strictEqual(filled[1].startDate, currentFirst);
assert.strictEqual(fillMissingStartDates([withRule, emptySkeletonGroup], ref).length, 2);

const withCustomStart = { ...emptySkeletonGroup, startDate: '2026-02-01' };
assert.strictEqual(hasPriceBookData({ ruleGroups: [withCustomStart] }, ref), true);

assert.strictEqual(hasPriceBookData({ ruleGroups: [emptySkeletonGroup, emptySkeletonGroup] }, ref), true);

// 5. XML RuleGroup counting for deploy safety check
const sampleXml = `<?xml version="1.0"?>
<CHTBillingRules>
  <!-- <RuleGroup startDate="2020-01-01" /> -->
  <RuleGroup payerAccounts="508022879475"></RuleGroup>
  <RuleGroup startDate="2026-02-01" endDate="2026-02-28" />
</CHTBillingRules>`;
assert.strictEqual(countRuleGroupsInXml(sampleXml), 2);
assert.strictEqual(countRuleGroupsInXml(''), 0);

// 6. Typed date parsing (DD/MM/YYYY, D/M/YYYY, separators, ISO, compact, invalid calendar dates)
assert.strictEqual(parseTypedDate('01/12/2026'), '2026-12-01');
assert.strictEqual(parseTypedDate('1/2/2026'), '2026-02-01');
assert.strictEqual(parseTypedDate('01-12-2026'), '2026-12-01');
assert.strictEqual(parseTypedDate('01.12.2026'), '2026-12-01');
assert.strictEqual(parseTypedDate('2026-12-01'), '2026-12-01');
assert.strictEqual(parseTypedDate('01122026'), '2026-12-01');
assert.strictEqual(parseTypedDate('29/02/2024'), '2024-02-29');
assert.strictEqual(parseTypedDate('29/02/2026'), null);
assert.strictEqual(parseTypedDate('31/04/2026'), null);
assert.strictEqual(parseTypedDate('01/12/26'), null);
assert.strictEqual(parseTypedDate(''), null);

// 7. Viewport-aware calendar popup placement (down vs up flip & edge clamping)
assert.deepStrictEqual(
    computePopupPosition({
        triggerRect: { top: 200, bottom: 236, left: 100 },
        popupWidth: 214,
        popupHeight: 225,
        viewportWidth: 1200,
        viewportHeight: 800,
    }),
    { top: 240, left: 100, placement: 'bottom' }
);
assert.deepStrictEqual(
    computePopupPosition({
        triggerRect: { top: 680, bottom: 716, left: 100 },
        popupWidth: 214,
        popupHeight: 225,
        viewportWidth: 1200,
        viewportHeight: 800,
    }),
    { top: 451, left: 100, placement: 'top' }
);
assert.deepStrictEqual(
    computePopupPosition({
        triggerRect: { top: 100, bottom: 136, left: 1100 },
        popupWidth: 214,
        popupHeight: 225,
        viewportWidth: 1200,
        viewportHeight: 800,
    }),
    { top: 140, left: 978, placement: 'bottom' }
);

console.log('All ruleGroupDates self-checks passed successfully!');

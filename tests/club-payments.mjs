import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const retired = new Set([337,344,354,373,380,390,409,411,413,415,417,419,
  ...Array.from({ length: 21 }, (_,i) => 232 + i * 2)]);
for (const locale of ['', 'ca/', 'en-GB/', 'de-DE/', 'fr-FR/', 'zh-CN/', 'ar/']) {
  for (const section of ['', 'ClubCSV/']) {
    const path = locale + section + 'index.html';
    test(path, async () => {
      const html = await readFile('dist/' + path, 'utf8');
      const ids = [...html.matchAll(/data-amount="p(\d+)"/g)].map(m => Number(m[1]));
      assert(!html.includes('[[VQp'));
      assert(!ids.some(id => retired.has(id)), 'monthly price still in use');
      const groups = [...html.matchAll(/<span [^>]*data-payment-details[^>]*hidden[^>]*>([\s\S]+?)<\/span>/g)];
      assert.equal(groups.length, 3);
      groups.forEach(([, group],i) => {
        assert.deepEqual([...group.matchAll(/data-amount="p(\d+)"/g)].map(m => Number(m[1])), [420+i,423+i,426+i]);
        assert.equal([...group.matchAll(/href="\/acceso\/\?volver=/g)].length, 3);
        assert(!/\d+\s*(?:€|欧元|يورو)/u.test(group));
      });
    });
  }
}

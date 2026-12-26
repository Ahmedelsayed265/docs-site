# دليل ثيم رِواق (React)

- `npm run dev`: يشغّله وأنت تعدّل على http://localhost:5190
- `npm run build`: يبني الموقع كامل في `dist/`، كل صفحة HTML جاهزة، تنرفع على أي استضافة ملفات.
- ارفعه على نطاق أو نطاق فرعي مستقل، مو داخل مجلد فرعي.

## وين أعدّل

| الشي | الملف |
|---|---|
| نص دليل | `src/guides/*.mdx` |
| ترتيب الأدلة وأسماؤها | `src/guides.js` |
| شرح قسم ونصائحه | `src/content/sections.js` |
| ترتيبات «رتّب صفحتك» | `src/content/plans.js` |
| الألوان والشكل | `src/styles.css` |

أسماء الإعدادات وقيمها تنقرأ من ملفات الثيم نفسها (`theme/**/*.schema.json`) مع كل تشغيل أو بناء، فما تحتاج تكتبها. لو أضفت قسم للثيم بدون شرح، البناء يوقف ويقول لك اسمه.

## الصور

شغّل المتجر المحلي أول: `preview/.venv/Scripts/python -X utf8 tools/qa/bare.py`، وبعدها من مجلد `rewaq`:
`node docs-site/scripts/shots.mjs 9411 home-d` (والباقي: home-m, extra-d, extra-m, headers, footers, cards, palettes, pages).

## الفحص

`npm run preview`، وبعدها من مجلد `rewaq`: `check.mjs` لكل الصفحات، و`try.mjs` للبحث والأدوات، و`axe.mjs` لسهولة الوصول.

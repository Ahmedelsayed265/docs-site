// The guides, in the order of the side menu. Each one is a file in src/guides/<id>.mdx
import { useSyncExternalStore } from 'react';
export const GUIDES = [
  { name: 'ابدأ من هنا', items: [
    { id: 'install', name: 'الشراء والتفعيل', text: 'من سوق ثيمات زد إلى متجرك، خطوة بخطوة' },
    { id: 'quick-start', name: 'البداية السريعة', text: 'من ثيم فاضي إلى متجر مرتب في ست خطوات' },
    { id: 'homepage', name: 'بناء الصفحة الرئيسية', text: 'كيف تضيف الأقسام وترتبها' },
    { id: 'launch', name: 'قبل الإطلاق', text: 'قائمة فحص تحفظ تقدمك' } ] },
  { name: 'الشكل والهوية', items: [
    { id: 'colors', name: 'الألوان والوضع الداكن', text: 'تسع لوحات جاهزة ولون لكل شي' },
    { id: 'fonts', name: 'الخطوط والأزرار', text: 'خط واحد مرتب ومقاسات متناسقة' },
    { id: 'header', name: 'رأس الصفحة والقائمة', text: 'ستة تصاميم وشعار وقائمة كبيرة' },
    { id: 'footer', name: 'التذييل والتوثيق', text: 'السجل والضريبة وروابط المتجر' },
    { id: 'cards', name: 'بطاقة المنتج', text: 'اثنا عشر تصميم وزر إضافة سريع' },
    { id: 'motion', name: 'الحركات', text: 'تشغيلها وتهدئتها وإيقافها' } ] },
  { name: 'صفحات المتجر', items: [
    { id: 'product-page', name: 'صفحة المنتج', text: 'الصور والخيارات والمقاسات والثقة' },
    { id: 'listing', name: 'صفحات التصنيفات', text: 'الشبكة والتصفية والبنرات داخلها' },
    { id: 'blog', name: 'المدونة', text: 'تفعيلها وعرض مقالاتها في الرئيسية' },
    { id: 'cart', name: 'السلة والدفع', text: 'السلة الجانبية وصفحة السلة' } ] },
  { name: 'المبيعات', items: [
    { id: 'offers', name: 'العروض والعدّادات', text: 'خصم وكود وعدّاد بدون لخبطة' },
    { id: 'installments', name: 'تابي وتمارا وأبل باي', text: 'متى تظهر وليش ما تظهر' },
    { id: 'loyalty', name: 'نقاط الولاء والكاش باك', text: 'من زد إلى واجهة المتجر' },
    { id: 'reviews', name: 'التقييمات والأسئلة', text: 'تظهر من تقييمات حقيقية' },
    { id: 'seasons', name: 'المواسم', text: 'لبّس متجرك لرمضان والعيد واليوم الوطني' } ] },
  { name: 'مرجع', items: [
    { id: 'extras', name: 'واتساب والنافذة والشاشة', text: 'أدوات عائمة تتحكم فيها' },
    { id: 'images', name: 'مقاسات الصور والفيديو', text: 'جدول المقاسات والأوزان' },
    { id: 'english', name: 'الإنجليزي والعملات', text: 'متجر بلغتين بدون نصوص ناقصة' },
    { id: 'speed', name: 'السرعة والظهور في البحث', text: 'اللي يبطّئ متجرك واللي يسرّعه' },
    { id: 'limits', name: 'الثيم وزد: من يسوي إيش', text: 'وين حدود الثيم' },
    { id: 'troubleshooting', name: 'حل المشاكل', text: 'أكثر المشاكل وحلها' },
    { id: 'changelog', name: 'سجل التحديثات', text: 'الجديد في الثيم' } ] },
];
export const FLAT = GUIDES.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name })));
const files = import.meta.glob('./guides/*.mdx'), loaded = {}, waiting = new Set();
export const load = async (id) => { const f = files[`./guides/${id}.mdx`]; if (f && !loaded[id]) { loaded[id] = (await f()).default; waiting.forEach((w) => w()); } };
export const ready = async (path) => { const m = path.match(/^guides\/([a-z-]+)/); if (m) await load(m[1]); };
export const useGuide = (id) => useSyncExternalStore((w) => { waiting.add(w); return () => waiting.delete(w); }, () => loaded[id], () => loaded[id]);

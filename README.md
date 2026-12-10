# شركة سيناز للمقاولات | SENAZ

موقع تعريفي عربي متجاوب مبني باستخدام React + Vite.

## التشغيل محلياً
1. ثبّت Node.js.
2. افتح مجلد المشروع في VS Code.
3. شغّل:
   ```bash
   npm install
   npm run dev
   ```
4. افتح الرابط الذي يظهر في الطرفية.

## تجهيز نسخة النشر
```bash
npm run build
```
سيتم إنشاء مجلد `dist`.

## النشر على Vercel
- ارفع محتويات هذا المشروع إلى GitHub.
- من Vercel اختر Add New Project ثم Import لمستودع GitHub.
- Framework Preset: Vite.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- اضغط Deploy.

## تعديل أرقام التواصل
الأرقام موجودة أعلى ملف `src/App.jsx` في:
`const phoneNumbers = [...]`

## الوسائط
الصور داخل `public/images` والفيديو داخل `public/videos`.

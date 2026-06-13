# ⚛ JSX Viewer

যেকোনো JSX file খুলে সরাসরি UI দেখো — কোনো setup ছাড়াই!

## 🚀 প্রথমবার Setup (একবারই করতে হবে)

```bash
cd jsx-viewer
npm install
npm start
```

## 📦 AppImage বানাতে চাইলে (অন্যকে share করার জন্য)

```bash
npm install
npm run dist
```
`dist/` ফোল্ডারে `.AppImage` ফাইল পাবে।
যেকোনো Linux user কে দাও — double click করলেই চলবে!

## ✅ কীভাবে কাজ করে

1. App চালু করো
2. "JSX File খোলো" বাটনে ক্লিক করো
3. তোমার `.jsx` বা `.js` file বেছে নাও
4. সাথে সাথে UI দেখাবে!

## ⚠️ সীমাবদ্ধতা

- External npm library (axios, tailwind etc) কাজ করবে না
- Component এর default export থাকতে হবে

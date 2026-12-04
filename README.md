# QuizBuzz

বাংলা ভাষার মোবাইল-ফ্রেন্ডলি কুইজ ওয়েব অ্যাপ।

## Features
- ১৫টি কুইজ ক্যাটাগরি ও ১৩৫টি প্রশ্ন
- ৪৫টি রঙিন থিম
- সহজ, মাঝারি ও কঠিন প্রশ্ন বাছাই
- প্রতি রাউন্ডে ১০/১৫/২০/৩০ বা সব প্রশ্ন
- একটি রাউন্ডে একই প্রশ্ন পুনরাবৃত্তি হয় না
- সঠিক/ভুল উত্তরের পর স্বয়ংক্রিয়ভাবে পরের প্রশ্ন
- স্কোর, স্ট্রিক, লেভেল আপ এবং লোকাল বেস্ট স্কোর
- সব ক্যাটাগরি থেকে র‍্যান্ডম কুইজ
- Node.js built-in HTTP server; extra package dependency নেই

## Local run
```bash
node server.js
```
Open http://localhost:3000.

## Deploy on Vercel
1. Import `taslima18101-ai/quizbuzz` from GitHub in Vercel.
2. Keep the project root at `/` and select the Other framework preset.
3. No build command or server runtime is required; Vercel serves the root `index.html` as a static site.
4. Deploy and use the generated `*.vercel.app` domain.

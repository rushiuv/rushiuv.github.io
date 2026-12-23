{
  "title": "高通先切除基带",
  "description": "陆军工程大学 2021 年 · 第四题第3小题(A)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入谱在 \(|\omega|<20\) 高一、其余零，首级在 \(|\omega|>10\) 增益一、其余零。求 A 点谱。

<div class="solve-flow" aria-label="推导顺序"><span>宽矩形</span><span>切除中心</span><span>左右各宽十</span></div>

## 原理与推导

频域逐点相乘，两者共同非零的频段才有输出。输入限制外边界，高通限制内边界，中心区被全部切除。

## 结论与核对

A 在 \((-20,-10)\) 和 \((10,20)\) 高一，其余零。两块宽度均为十，仍为实偶谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-27/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-29/)

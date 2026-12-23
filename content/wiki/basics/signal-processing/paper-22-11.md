{
  "title": "样值有界和冲激列有界的差别",
  "description": "武汉理工大学 2021 年 · 第二题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r=\sum_{k=0}^\infty e(t)\delta(t-kT)\)，\(T>0\)，判断有界输入有界输出。

<div class="solve-flow" aria-label="推导顺序"><span>有界输入</span><span>检查离散权重</span><span>区分冲激幅度</span></div>

## 原理与推导

先明确输出类型。若把输出理解为离散样值，\(|e(t)|\le M\) 推出 \(|e(kT)|\le M\)，所以样值映射有界。若严格保留题面连续冲激列，取常数一就会产生单位冲激列。

## 结论与核对

另一解法的稳定结论只适用于样值权重。理想冲激是分布，不属于普通有界函数，不能直接声称连续输出幅度有界。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-10/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-12/)

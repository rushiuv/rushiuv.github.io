{
  "title": "反转加平移后哪些样值肯定为零",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(f[k]\) 只可能在 \(2\le k\le4\) 非零，判断 \(f[-k-2]\) 一定为零的范围。

<div class="solve-flow" aria-label="推导顺序"><span>代入新索引</span><span>负号翻转不等式</span><span>取区间外部</span></div>

## 原理与推导

将整个新自变量放进原区间，\(2\le-k-2\le4\)。两端加二，再乘负一并反转不等号，得到 \(-6\le k\le-4\)。

## 结论与核对

所以 \(k<-6\) 或 \(k>-4\) 必为零。汇编把平移方向反了。代入 \(k=-5\) 得原索引 3，可快速排查。

---

昆明理工大学 2021 · 信号与系统 · 题册第 66 页 · 原题 二6 · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-15/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-17/)

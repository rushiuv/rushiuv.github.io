{
  "title": "斜线段与延迟矩形的卷积",
  "description": "广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 四1(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

第一信号在零至一为 \(1+t\)，第二信号在一至二为一，其他处均为零。求卷积。

<div class="solve-flow" aria-label="推导顺序"><span>一处初遇</span><span>二处面积最大</span><span>三处离开</span></div>

## 原理与推导

只需在 \([0,1]\) 与 \([t-2,t-1]\) 的交集积分 \(1+\tau\)。原函数为 \(P(v)=v+v^2/2\)。前半段上限移动，后半段下限移动。

## 结论与核对

在 \(1\le t\le2\) 为 \(P(t-1)\)，在 \(2<t\le3\) 为 \(3/2-P(t-2)\)，其他处零。两式在二处同为 \(3/2\)，检查末端三处回零。

---

广州大学 2021 · 信号与系统 · 题册第 44 页 · 原题 四1(2) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-31/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-33/)

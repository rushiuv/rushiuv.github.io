{
  "title": "镜像系统为何是时变的",
  "description": "广州大学 2021 · 信号与系统 · 题册第 43 页 · 原题 三1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(r(t)=e(1-t)\)，判断线性与时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>加权可分配</span><span>延迟方向反转</span><span>线性时变</span></div>

## 原理与推导

反射只改变取样位置，仍有 \(T[ae+bf]=aT[e]+bT[f]\)。若先延迟输入，得 \(e(1-t-\tau)\)，若先反射再延迟，得 \(e(1-t+\tau)\)。

## 结论与核对

选 B，线性时变。反射将时间平移方向反转，两个运算无法任意交换。

---

广州大学 2021 · 信号与系统 · 题册第 43 页 · 原题 三1 · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-20/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-22/)

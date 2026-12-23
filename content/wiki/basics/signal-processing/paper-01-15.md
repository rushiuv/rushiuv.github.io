{
  "title": "先平方再调制的三个比例因子",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 15 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设 \(f_1\) 的角频率谱为 \(F_1\)。求 \(\tfrac12 f_1^2(t)\cos\omega_0t\) 的频谱。

<div class="solve-flow" aria-label="推导顺序"><span>平方产生自卷积</span><span>左右各移一次</span><span>各取一半</span><span>再乘题设系数</span></div>

## 原理与推导

采用正变换不带系数的约定。平方相当于两个相同频谱卷积，再除以 \(2\pi\)。记 \(G=F_1*F_1\)。余弦含两支幅度各半的复指数，分别把卷积结果左右搬移。最后还要乘题设的二分之一。

\[
F_2(\omega)=\frac{G(\omega-\omega_0)+G(\omega+\omega_0)}{8\pi}
\]

## 结论与核对

把载频设为零，两份完全重合，得到 \(G/(4\pi)\)，正是平方信号的一半。平移发生在卷积完成以后。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 15 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-14/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-16/)

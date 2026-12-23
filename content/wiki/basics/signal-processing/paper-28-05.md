{
  "title": "截断余弦的傅里叶变换",
  "description": "中国海洋大学 2021 年 · 第三题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x(t)\) 在 \(|t|\le1\) 内是 \(\cos(\pi t/2)\)，其余为零。求频谱。

<div class="solve-flow" aria-label="推导顺序"><span>矩形开窗</span><span>两谱平移</span><span>处理可去奇点</span></div>

## 原理与推导

宽二的矩形窗谱为 \(2\sin\omega/\omega\)。乘余弦将频谱向正负 \(\pi/2\) 各搬一份并减半。令 \(a=\pi/2\)，则

\[
X=\frac{\sin(\omega-a)}{\omega-a}+\frac{\sin(\omega+a)}{\omega+a}=\frac{\pi\cos\omega}{a^2-\omega^2}
\]

## 结论与核对

原信号为实偶函数，谱也实偶。在 \(\omega=\pm a\) 处取极限一，零频值 \(4/\pi\) 等于波形面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-04/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-06/)

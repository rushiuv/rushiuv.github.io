{
  "title": "临界采样后的周期主瓣",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四5(4a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱 \(F\) 在 \([-\pi,\pi]\) 为 \(4(\sin\omega/\omega)^2\)，带外零，按一秒周期理想采样，求频谱并描述图形。

<div class="solve-flow" aria-label="推导顺序"><span>负二圆周率峰</span><span>零频峰</span><span>正二圆周率峰</span></div>

## 原理与推导

时域乘冲激列使频域复制，每个副本系数为 \(1/T=1\)。

\[
F_s(j\omega)=\sum_{n\in\mathbb Z}F(j(\omega-2\pi n)).
\]

## 结论与核对

各峰在 \(2\pi n\) 处高四，零点在 \((2n+1)\pi\)，重复绘制主瓣。不能把未截断的旁瓣也带入。

---

华北电力大学 2021 · 信号与系统 · 题册第 59 页 · 原题 四5(4a) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-42/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-44/)

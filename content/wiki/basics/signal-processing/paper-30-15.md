{
  "title": "复指数调制与冲激导数",
  "description": "中国石油大学 2021 年 · 第四题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(te^{-j2t}\sin(4t)\) 的傅里叶变换，正变换核取 \(e^{-j\omega t}\)。

<div class="solve-flow" aria-label="推导顺序"><span>正弦拆分</span><span>两线左移</span><span>频域求导</span></div>

## 原理与推导

把正弦拆成一正一负两支复指数。乘 \(e^{-j2t}\) 后，角频率变成 2 和负 6，对应谱为 \(\pi[\delta(\omega-2)-\delta(\omega+6)]/j\)。时域再乘 \(t\) 等效于频域对角频率求导并乘 \(j\)。

## 结论与核对

\[
X=\pi[\delta'(\omega-2)-\delta'(\omega+6)]
\]

调制使两条谱线同向左移，求导只改变冲激类型。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-14/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-16/)

{
  "title": "正交混频合成带通",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 六(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入分别乘 \(\cos\omega_0t\) 和 \(\sin\omega_0t\)，经过相同单位增益低通 \(H_1\) 后各乘原本振再相加。截止 \(\omega_c<\omega_0\)，求特性。

<div class="solve-flow" aria-label="推导顺序"><span>正交下变频</span><span>同样低通</span><span>相干合成带通</span></div>

## 原理与推导

在卷积积分中，两个支路的内外乘子相加为 \(\cos(\omega_0(t-\tau))\)，故总冲激响应等于 \(h_1(t)\cos\omega_0t\)。

\[
H(\omega)=\tfrac12[H_1(\omega-\omega_0)+H_1(\omega+\omega_0)]
\]

## 结论与核对

两块不重叠的通带中心在 \(\pm\omega_0\)，各宽 \(2\omega_c\)、增益二分之一。正交相加消掉了二倍频搬移项。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 六(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-12/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-14/)

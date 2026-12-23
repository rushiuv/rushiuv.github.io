{
  "title": "识别指数正弦与指数余弦的卷积",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 七 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(x[n]=u[n]\sum_{k=0}^na^kb^{n-k}\cos(\omega_0k)\sin(\omega_0(n-k))\) 的双边 Z 变换与收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>拆指数项</span><span>识别卷积</span><span>两个几何级数</span><span>频域相乘</span></div>

## 原理与推导

求和中一项依赖 \(k\)，另一项依赖 \(n-k\)，且两者都从零开始，这是两个右边序列的卷积。用欧拉公式展开，几何级数求和后记 \(D_c=z^2-2cz\cos\omega_0+c^2\)。

## 结论与核对

\[
X(z)=\frac{z(z-a\cos\omega_0)}{D_a}\frac{bz\sin\omega_0}{D_b}
\]

通常收敛域为 \(|z|>\max(|a|,|b|)\)。若出现消极点按化简后最外极点重判，正弦序列恒零时整体为零。

---

电子科技大学 2021 · 信号与系统 · 题册第 33 页 · 原题 七 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-21/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-23/)

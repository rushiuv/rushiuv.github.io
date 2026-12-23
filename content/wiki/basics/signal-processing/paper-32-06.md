{
  "title": "衰减正弦的频谱",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 5 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(e^{-2t}\sin(4t)u(t)\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>拆正弦</span><span>平移两支谱</span><span>相减通分</span><span>检查直流</span></div>

## 原理与推导

正弦的两支复指数分别把衰减指数谱平移到正负 4。由欧拉公式，先取两支之差再除以 \(2j\)。

\[
F=\frac1{2j}\left(\frac1{2+j(\omega-4)}-\frac1{2+j(\omega+4)}\right)
\]



\[
F=\frac4{20-\omega^2+4j\omega}
\]

## 结论与核对

零频率取值为 0.2，对应衰减振荡的净面积。实部偶、虚部奇，符合实时域信号的共轭对称性。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 5 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-05/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-07/)

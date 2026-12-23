{
  "title": "希尔伯特变换怎样改变输入谱",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(f(t)\) 的频谱为 \(F(j\omega)\)，通过响应 \(1/(\pi t)\) 的主值系统。求输出谱。

<div class="solve-flow" aria-label="推导顺序"><span>分正负频率</span><span>反向转九十度</span><span>合成输出</span></div>

## 原理与推导

线性时不变系统的频域作用是相乘。该核在正频率取 \(-j\)、负频率取 \(j\)，所以正负频率反向旋转，保持实信号原有的共轭对称。

## 结论与核对

\[
\widehat F(j\omega)=-j\operatorname{sgn}(\omega)F(j\omega)
\]

非零频率幅度不变，直流被抑制。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-14/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-16/)

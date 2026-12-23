{
  "title": "余弦的希尔伯特变换",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(\omega_0>0\) 求 \(\cos(\omega_0t)\) 经主值核 \(1/(\pi t)\) 后的输出。

<div class="solve-flow" aria-label="推导顺序"><span>余弦拆分</span><span>两支分别移相</span><span>合成正弦</span></div>

## 原理与推导

将余弦写成两支幅度各为一半的复指数。正频率乘 \(-j\)，负频率乘 \(j\)。

\[
\hat f(t)=\frac{e^{j\omega_0t}-e^{-j\omega_0t}}{2j}
\]

## 结论与核对

得到 \(\sin(\omega_0t)\)。反过来正弦的希尔伯特变换为负余弦，连续变换两次会反号。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 四4 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-16/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-18/)

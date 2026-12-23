{
  "title": "正弦的正负频率各带多少相位",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 14 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin(t+\pi/4)\) 在基函数 \(e^{jkt}\) 下的全部傅里叶级数系数。

<div class="solve-flow" aria-label="推导顺序"><span>正弦改余弦</span><span>分成两支旋转</span><span>读出系数</span><span>核对共轭</span></div>

## 原理与推导

先改写为 \(\cos(t-\pi/4)\)，这样相位可以直接从两项指数读出。

\[
x(t)=\tfrac12 e^{-j\pi/4}e^{jt}+\tfrac12 e^{j\pi/4}e^{-jt}
\]

每一项中随时间旋转的部分决定下标，前面不随时间变化的复数才是系数。

## 结论与核对

\(c_1=e^{-j\pi/4}/2\)，\(c_{-1}=e^{j\pi/4}/2\)，其余均为零。两项共轭，代入零时刻求和得到 \(\sqrt2/2\)。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 14 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-13/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-15/)

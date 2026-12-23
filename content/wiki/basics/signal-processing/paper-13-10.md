{
  "title": "插零与右移的离散频谱",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 五(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(x[n]\) 在 \(|n|\le2\) 为一，其余为零。相邻样点间插一个零并保持原点，求 \(x_2[n-1]\) 的 DTFT。

<div class="solve-flow" aria-label="推导顺序"><span>原五点</span><span>间隔翻倍</span><span>右移一拍</span></div>

## 原理与推导

插零后非零位置在负四、负二、零、二、四。把原频率变量换成两倍再乘右移一拍的相位因子。

\[
Y=e^{-j\omega}\sum_{k=-2}^2e^{-j2k\omega}=e^{-j\omega}\frac{\sin5\omega}{\sin\omega}
\]

## 结论与核对

分母为零时由有限和取值。直流为五，说明插零未改变样值总和。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 五(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-09/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-11/)

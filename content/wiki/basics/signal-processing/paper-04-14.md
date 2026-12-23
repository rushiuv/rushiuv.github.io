{
  "title": "时移是否改变带宽",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(x(t)\) 频带宽度为 \(\omega_m\)，判断 \(x(2t-1)\) 的带宽是否加倍。

<div class="solve-flow" aria-label="推导顺序"><span>时间压缩</span><span>频轴伸展</span><span>平移只改相位</span></div>

## 原理与推导

改写自变量为 \(2(t-1/2)\)。先压缩时间，使同样的波动在一半时间内完成，再整体右移半个时间单位。

\[
Y(\omega)=\tfrac12e^{-j\omega/2}X(\omega/2)
\]

## 结论与核对

判断为真，带宽变成 \(2\omega_m\)。前面的相位因子模为一，不移动频谱边界。

---

北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二4 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-13/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-15/)

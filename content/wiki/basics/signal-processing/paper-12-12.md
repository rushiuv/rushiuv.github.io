{
  "title": "从抽样函数读取截止频率",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(\sin(4\pi t)/(\pi t)\) 作理想采样，求最大可恢复采样间隔。

<div class="solve-flow" aria-label="推导顺序"><span>矩形谱边界</span><span>最高二赫兹</span><span>每秒四点</span></div>

## 原理与推导

该函数是单位矩形谱在 \([-4\pi,4\pi]\) 上的逆变换。副本中心间隔 \(2\pi/T\) 至少等于总宽 \(8\pi\)，故

\[
T\le 1/4\ \mathrm s.
\]

## 结论与核对

临界值四分之一秒。最高频率是 2 Hz，不能把角频率直接当成赫兹。

---

华北电力大学 2021 · 信号与系统 · 题册第 57 页 · 原题 二2 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-11/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-13/)

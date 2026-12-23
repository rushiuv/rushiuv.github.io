{
  "title": "时间采样为何需要限带",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二9 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

说明时域采样定理的核心与可恢复条件。

<div class="solve-flow" aria-label="推导顺序"><span>时间抽样</span><span>频谱搬移复制</span><span>低通取回原谱</span></div>

## 原理与推导

采样相当于乘周期冲激列，频域中原谱按采样角频率平移并叠加。若原谱限于 \([-B,B]\) Hz，每份副本宽度为 \(2B\)。

\[
f_s>2B.
\]

 此时可低通分离中心副本，再恢复幅度。

## 结论与核对

时域离散化对应频谱周期化。若副本相叠，同一频点已混入多个未知值，普通低通无法分离。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 二9 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-17/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-19/)

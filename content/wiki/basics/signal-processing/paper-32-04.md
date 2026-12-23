{
  "title": "固定网格能否跟随任意时移",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 3(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

固定冲激串间隔为 \(T\)，连续输入乘该冲激串得到输出。判断系统有无时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>恒定输入</span><span>先移输入</span><span>再与移动输出比较</span><span>网格错开</span></div>

## 原理与推导

以恒定输入 1 做实验。把输入推迟半个周期仍然得到 1，输出冲激仍出现于 \(nT\)。若把原输出推迟半周期，冲激则落在 \(nT+T/2\)。两组位置完全错开。

\[
S[1](t-T/2)\ne S[1(\cdot-T/2)](t)
\]

## 结论与核对

系统时变。整数倍周期移动时两者相同，但时不变性要求对所有允许的连续时移都成立。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 3(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-03/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-05/)

{
  "title": "固定时钟采样是否线性",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 11 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用固定周期的冲激串 \(p(t)\) 乘连续信号实现理想采样。判断运算的线性与时不变性。

<div class="solve-flow" aria-label="推导顺序"><span>固定时钟</span><span>每点取值</span><span>权重可提出</span><span>线性成立</span></div>

## 原理与推导

检验线性时，先区分输入和固定的时钟。任意两路信号加权后再采样，与逐路采样后加权完全一致。

\[
p(ax_1+bx_2)=apx_1+bpx_2
\]

时移却不同。取输入恒为 1，先平移输入半个周期，采样点仍在原网格。先采样再平移，整排冲激都移到了网格中间。

## 结论与核对

填线性。按连续时间输入输出比较，它是时变系统，只有整周期平移能和采样交换。

---

北京工业大学 2021 · 信号与系统 · 题册第 9 页 · 原题 11 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-10/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-12/)

{
  "title": "采样后能否恰好回到同一相位",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续周期信号均匀采样后是否必为周期序列？

<div class="solve-flow" aria-label="推导顺序"><span>每拍前进固定相位</span><span>检查整圈</span><span>无理比不回原点</span></div>

## 原理与推导

取 \(x(t)=\cos(2\pi t)\)，采样间隔 \(T_s=\sqrt2\) 秒。若存在整数周期 \(N>0\)，仅比较第零点和第 \(N\) 点就要求 

\[
\sqrt2N=m,\quad m\in\mathbb Z.
\]

 这与无理性矛盾。

## 结论与核对

错误。若采样间隔与原周期之比为有理数 \(p/q\)，走完 \(q\) 拍恰好跨过 \(p\) 个周期，此时能保证周期性。

---

北京交通大学 2017 · 信号与系统 · 题册第 20 页 · 原题 一3 · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-02/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-04/)

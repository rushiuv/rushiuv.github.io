{
  "title": "时钟采样的线性",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 3(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输出为 \(y(t)=\sum_n f(t)\delta(t-nT)\)，时钟间隔 \(T>0\) 固定。判断是否线性。

<div class="solve-flow" aria-label="推导顺序"><span>固定时钟</span><span>取样值</span><span>拆开权重</span><span>叠加成立</span></div>

## 原理与推导

每个冲激只读取一个样值。将输入改为 \(af+bg\)，采样时刻仍是同一组 \(nT\)，每个位置的权重恰好是 \(af(nT)+bg(nT)\)。

\[
S[af+bg]=aS[f]+bS[g]
\]

## 结论与核对

系统线性。乘法两端中只有一端是待处理输入，另一端为固定函数，所以不能一看到乘法就判非线性。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 3(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-02/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-04/)

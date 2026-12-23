{
  "title": "阶跃驱动下的全响应与导数跳变",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 五3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H(s)=s/(s^2+5s+6)\)，已知 \(y(0^-)=2\)、\(y'(0^-)=1\)，输入单位阶跃。求全响应。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃求导</span><span>保留初值</span><span>分解留数</span><span>验证跳变</span></div>

## 原理与推导

微分方程右边为输入的导数，即单位冲激。单边变换保留导数初值，得 \((s^2+5s+6)Y=1+2s+1+10\)。分解得 

\[
Y(s)=\frac8{s+2}-\frac6{s+3}
\]

## 结论与核对

\(t\ge0\) 时 \(y(t)=8e^{-2t}-6e^{-3t}\)。起点仍为 2，右导数变为 2，比左导数多 1，恰好来自冲激面积。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 五3 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-17/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-19/)

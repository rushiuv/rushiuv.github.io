{
  "title": "单位圆外的因果极点",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 四1(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统满足 \(y[k]+5y[k-1]+6y[k-2]=x[k]+x[k-1]\)。求系统函数、脉冲响应和稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>分母分解</span><span>取外侧收敛域</span><span>交替增长</span></div>

## 原理与推导

零状态变换后令 \(r=z^{-1}\)，通分拆项 

\[
H(z)=\frac{1+r}{(1+2r)(1+3r)}=\frac{-1}{1+2r}+\frac2{1+3r}.
\]

 因果性要求 \(|z|>3\)，两个几何级数都向右展开。

## 结论与核对

\[
h[k]=(2(-3)^k-(-2)^k)u[k].
\]

 绝对和发散，故不稳定。前两拍为 1、负四，满足原递推。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 四1(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-35/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-37/)

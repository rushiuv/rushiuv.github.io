{
  "title": "二阶微分方程的零极点",
  "description": "广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统满足 \(y''-y'-2y=x\)，求传递函数和零极点图。

<div class="solve-flow" aria-label="推导顺序"><span>微分转乘法</span><span>分解特征式</span><span>实轴标两个极点</span></div>

## 原理与推导

零状态变换后 \(Y(s)(s^2-s-2)=X(s)\)，分母分解并按极点拆开。

\[
H=\frac1{(s-2)(s+1)}=\frac{1/3}{s-2}-\frac{1/3}{s+1}.
\]

## 结论与核对

实轴负一、正二各画一个叉，无有限零点。相同极点分布可对应三种收敛域，不能先删掉任一项。

---

广州大学 2021 · 信号与系统 · 题册第 45 页 · 原题 四2(1) · 条件重述。本卷参考解见答案册 PDF 第 45–52 页。

[← 上一问](/wiki/basics/signal-processing/paper-09-32/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-34/)

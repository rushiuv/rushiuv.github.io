{
  "title": "从极零图搭出直接型结构",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 14 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统有零点 \(-1\) 和极点 \(-1/2\pm j\sqrt2/2\)，且 \(h[1]=2\)。求直接型信号流图。

![从极零图搭出直接型结构](/images/signal819/papers/paper-32-18.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入减反馈</span><span>内部节点</span><span>两级延迟</span><span>两抽头分别乘二</span></div>

## 原理与推导

共轭极点给出分母 \(z^2+z+3/4\)。分子为 \(K(z+1)\)，最高次差一拍，故 \(h[1]=K\)。按延迟写成

\[
H=\frac{2z^{-1}+2z^{-2}}{1+z^{-1}+0.75z^{-2}}
\]

两级延迟共用同一内部变量，反馈在输入端相加。

\[
v[n]=x[n]-v[n-1]-0.75v[n-2]
\]

## 结论与核对

输出为 \(2v[n-1]+2v[n-2]\)。冲激输入的首拍为零，第二拍为 2，既验证延迟又验证增益。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 14 · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-17/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-19/)

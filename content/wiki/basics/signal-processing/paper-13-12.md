{
  "title": "构造周期实偶谱的时域信号",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 五(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

构造一个 \(X\) 周期、虚部为零、共轭对称且全轴积分为零的信号。

<div class="solve-flow" aria-label="推导顺序"><span>偶对称双冲激</span><span>周期余弦谱</span><span>区分积分意义</span></div>

## 原理与推导

实且共轭对称意味着实偶谱。选 \(X=2\cos\omega\)，它每周期平均为零。把余弦拆成两个复指数，逆变换得

\[
x(t)=\delta(t+1)+\delta(t-1)
\]

## 结论与核对

在正负一各画单位冲激，原点没有冲激。题中全轴积分需按广义或正则化意义理解，普通积分截到 \(\pm R\) 得 \(4\sin R\)，没有极限。若要求通常意义下积分收敛，取零信号。

---

华南理工大学 2021 · 信号与系统 · 题册第 62 页 · 原题 五(3) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-11/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-13/)

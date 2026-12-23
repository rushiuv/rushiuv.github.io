{
  "title": "等阶传递函数的直接通路",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四1(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

取因果 \(H(s)=(s^2+s)/(s^2+2s+5)\)，求冲激响应。

<div class="solve-flow" aria-label="推导顺序"><span>同阶长除</span><span>拆出直达项</span><span>配方求振荡项</span></div>

## 原理与推导

分子分母同阶，先长除得到一，再配平方。

\[
H=1-\frac{s+1}{(s+1)^2+4}-\frac4{(s+1)^2+4}.
\]

 常数一反变换为单位冲激，其余为指数包络的正弦和余弦。

## 结论与核对

\[
h=\delta(t)-e^{-t}(\cos2t+2\sin2t)u(t).
\]

 高频极限为一，不能漏掉直接通路。冲激响应按初态清零定义。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四1(1) · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-19/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-21/)

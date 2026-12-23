{
  "title": "由差分方程找极点与收敛域",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 七1(a) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果线性时不变系统满足 

\[
y[n]+0.3y[n-1]-0.1y[n-2]=x[n]-x[n-1]
\]

求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>延迟变幂次</span><span>输出除输入</span><span>分解极点</span><span>选外侧区域</span></div>

## 原理与推导

对零状态响应作 Z 变换，延迟一个样本对应乘 \(z^{-1}\)。把输出项合并后除以输入，得 

\[
H(z)=\frac{1-z^{-1}}{(1+0.5z^{-1})(1-0.2z^{-1})}
\]

极点分别为 −0.5、0.2，分子零点在 1，没有约去任何极点。

## 结论与核对

因果性要求响应向右延伸，收敛域为 \(|z|>0.5\)。单位圆包含在其中，故能讨论频率响应。代入 1 检查直流增益确为零。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 七1(a) · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-25/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-27/)

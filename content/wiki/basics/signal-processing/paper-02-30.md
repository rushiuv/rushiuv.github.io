{
  "title": "一直存在的交替序列为何没有接通暂态",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 七4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定因果系统 

\[
H(z)=\frac{1-z^{-1}}{1+0.3z^{-1}-0.1z^{-2}}
\]

输入为全时间轴的 \((-1)^n\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>全时交替</span><span>数字频率为圆周半圈</span><span>代入负一</span><span>等比输出</span></div>

## 原理与推导

将输入写为 \(e^{j\pi n}\)。卷积时延迟 \(k\) 拍会多出 \(e^{-j\pi k}\)，与冲激响应加权求和恰是 \(H(e^{j\pi})\)。系统稳定保证求和收敛。

\[
H(-1)=\frac{2}{1-0.3-0.1}=\frac{10}{3}
\]

## 结论与核对

\[
y[n]=\tfrac{10}{3}(-1)^n
\]

输入从负无穷就存在。若额外乘单位阶跃，接通瞬间的前史会改变，不能直接沿用这个结果。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 18 页 · 原题 七4 · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-29/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-31/)

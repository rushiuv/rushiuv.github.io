{
  "title": "输出方程为什么没有直通项",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 27(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统满足 \(y'''+7y''+14y'+8y=3u\)，状态依次为输出及其一、二阶导数。建立输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>三维状态</span><span>选择第一分量</span><span>读出位移</span><span>无直接输入</span></div>

## 原理与推导

输出方程只描述从当前状态读取什么。既然第一分量就是输出，读出时只保留第一列的权重。输入影响的是第三分量的导数，需要经过积分才能改变输出。

\[
y=\begin{bmatrix}1&0&0\end{bmatrix}x+0u
\]

## 结论与核对

\(C=[1,0,0]\)，\(D=0\)。零初值下消去状态得到 \(Y/U=3/(s^3+7s^2+14s+8)\)，高频极限为零，也说明没有直接通路。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 27(2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-39/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

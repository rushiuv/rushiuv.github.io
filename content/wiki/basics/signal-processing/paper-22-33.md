{
  "title": "反馈取自积分器之前",
  "description": "武汉理工大学 2021 年 · 第十题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个积分器输出为 \(x_1,x_2\)，第二级输入 \(x_1+x_2\)，该输入乘二回到第一加法器，另有 \(-3x_1\) 回送和外部 \(e\)。写状态方程。

<div class="solve-flow" aria-label="推导顺序"><span>读第二级输入</span><span>顶部乘二</span><span>代入首级</span></div>

## 原理与推导

积分器输入等于状态导数。故 \(\dot x_2=x_1+x_2\)，第一式应写成 \(\dot x_1=e-3x_1+2\dot x_2\)。消去右侧导数。

\[
\dot x=\begin{bmatrix}-1&2\\1&1\end{bmatrix}x+\begin{bmatrix}1\\0\end{bmatrix}e
\]

## 结论与核对

若把顶部反馈看成第二积分器之后取样，会漏掉 \(2x_1\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-32/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-34/)

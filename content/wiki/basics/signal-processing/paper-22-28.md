{
  "title": "从负实极点得到递推系数",
  "description": "武汉理工大学 2021 年 · 第九题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已由两次同初态实验得到 \(H=1/[(1+z^{-1})(1+2z^{-1})]\)，写输入 \(e\) 与输出 \(r\) 的差分方程。

<div class="solve-flow" aria-label="推导顺序"><span>两个一阶因子</span><span>展开</span><span>形成二阶递推</span></div>

## 原理与推导

展开分母得到一、三、二，分别对应当前输出和过去两拍。将整个分母乘到输出端。

\[
r[k]+3r[k-1]+2r[k-2]=e[k]
\]

## 结论与核对

将输入置零，代入 \((-1)^k\) 或 \((-2)^k\) 都应满足方程，可检验符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-27b/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-29/)

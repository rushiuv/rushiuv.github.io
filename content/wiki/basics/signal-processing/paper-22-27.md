{
  "title": "两次同初态实验反求系统函数",
  "description": "武汉理工大学 2021 年 · 第九题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态两次输入为 \(2^ku[k],u[k]\)，输出分别为 \([2(-1)^k/3-(-2)^k+2^k/3]u[k]\) 与 \([(-1)^k/2-2(-2)^k/3+1/6]u[k]\)。求传函。

<div class="solve-flow" aria-label="推导顺序"><span>同初态作差</span><span>逐项变换</span><span>两变换相除</span></div>

## 原理与推导

同初态相减后零输入项相消。令 \(q=z^{-1}\)，差输入为 \(1/(1-2q)-1/(1-q)\)，差输出为 \(1/[6(1+q)]-1/[3(1+2q)]+1/[3(1-2q)]-1/[6(1-q)]\)。相除得

\[
H=\frac1{(1+q)(1+2q)}
\]

## 结论与核对

用单次实验的总响应除以输入会把初始储能混入系统函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-26/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-27b/)

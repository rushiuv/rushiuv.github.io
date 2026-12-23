{
  "title": "两次实验相减消除未知初态",
  "description": "武汉理工大学 2021 年 · 第九题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

同初态两次输入为 \(2^ku[k],u[k]\)，输出分别由 \((-1)^k,(-2)^k,2^k\) 的系数 \((2/3,-1,1/3)\) 及 \((-1)^k,(-2)^k,1\) 的系数 \((1/2,-2/3,1/6)\) 合成，均从零开始。求因果 \(H,h\)。

<div class="solve-flow" aria-label="推导顺序"><span>两次实验作差</span><span>约去共同初态</span><span>比值求系统</span></div>

## 原理与推导

作差后初始响应相消。令 \(q=z^{-1}\)，差输入为 \(1/(1-2q)-1/(1-q)\)。差输出为 \(1/[6(1+q)]-1/[3(1+2q)]+1/[3(1-2q)]-1/[6(1-q)]\)。相除约分得

\[
H=\frac1{(1+q)(1+2q)}
\]

## 结论与核对

外域展开给 \(h[k]=[2(-2)^k-(-1)^k]u[k]\)。直接取某次总响应与输入之比会混进原始储能。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-26/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-28/)

{
  "title": "两拍矩形输入经过并联再延迟",
  "description": "西安理工大学 2020 年 · 第8题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(h_1[k]=u[k]\)，\(H_2=z/(z+1)\)，两者并联求和后过 \(H_3=1/z\)。输入 \(u[k]-u[k-2]\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>两支并联</span><span>输入约去交替项</span><span>延迟一拍</span></div>

## 原理与推导

令 \(q=z^{-1}\)，并联系统为 \(1/(1-q)+1/(1+q)=2/(1-q^2)\)。输入只有两拍非零，变换是 \(1+q\)，正好约去交替因子。最后再乘一级延迟 \(q\)。

## 结论与核对

\[
Y=2q/(1-q),\qquad y[k]=2u[k-1]
\]

首拍尚未传到输出，下一拍起恒为 2。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-12/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

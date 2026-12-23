{
  "title": "二阶差分式的传递函数",
  "description": "西北工业大学 2020 年 · 第一题第9小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y[k]-3y[k-1]/4+y[k-2]/8=f[k]+f[k-1]/3\)，求因果 \(H\)。

<div class="solve-flow" aria-label="推导顺序"><span>延迟化负幂</span><span>分离输入输出</span><span>标极点</span></div>

## 原理与推导

令 \(q=z^{-1}\)，零状态下每延迟一拍对应乘一个 \(q\)。输出与输入的多项式分别是 \(1-3q/4+q^2/8\) 与 \(1+q/3\)，故

\[
H=\frac{1+q/3}{(1-q/2)(1-q/4)}
\]

## 结论与核对

两极点位于正实轴二分之一和四分之一，因果域为 \(|z|>1/2\)。输入端的一拍延迟影响分子。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-08/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-09b/)

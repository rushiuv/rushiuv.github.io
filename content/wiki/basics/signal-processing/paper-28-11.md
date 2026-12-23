{
  "title": "两次同初态阶跃实验求传函",
  "description": "中国海洋大学 2021 年 · 第六题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(u[n]\) 时总响应为 \((1+2^n)u[n]\)，同初态输入 \(2u[n]\) 时为 \([2-2^n+(-1/2)^n]u[n]\)，求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>同初态相减</span><span>单位阶跃响应</span><span>一阶差分</span></div>

## 原理与推导

后一次减前一次可消掉零输入部分，得到单位阶跃零状态响应 \([1-2\cdot2^n+(-1/2)^n]u[n]\)。令 \(q=z^{-1}\)，将其变换乘 \(1-q\) 去掉阶跃因子。

\[
H(z)=\frac{-3.5q+2q^2}{1-1.5q-q^2}
\]

## 结论与核对

阶跃首拍响应为零，故分子不应有常数项。第二拍为负三点五，与第一延迟系数一致。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-10/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-12/)

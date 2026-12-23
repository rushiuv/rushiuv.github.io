{
  "title": "用直流增益锁定第二个极点",
  "description": "中国石油大学 2021 年 · 第六题(1a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y[k]+ay[k-1]+by[k-2]=f[k]+cf[k-1]+df[k-2]\) 在原点有二阶零点，在 \(1/2\) 有一阶极点，\(H(1)=8/3\)。求 \(H\)。

<div class="solve-flow" aria-label="推导顺序"><span>读出分子</span><span>设未知极点</span><span>代直流增益</span></div>

## 原理与推导

同乘 \(z^2\) 后分子首项系数是 1，二重零点使分子只能为 \(z^2\)。设另一极点为 \(p\)，则在 \(z=1\) 有 \(1/[(1-1/2)(1-p)]=8/3\)，解得 \(p=1/4\)。

## 结论与核对

\[
H=\frac{z^2}{(z-1/2)(z-1/4)}
\]

直流增益对应单位圆上角度为零的点。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-19/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-21/)

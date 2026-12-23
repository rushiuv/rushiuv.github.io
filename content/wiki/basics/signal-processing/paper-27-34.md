{
  "title": "由零极点还原递推系数",
  "description": "长安大学 2021 年 · 第四题第4小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(y[k]+ay[k-1]+by[k-2]=f[k]+cf[k-1]\)，非零零点为 0.65，两极点为 0.3、0.5。求传递函数和系数。

![由零极点还原递推系数](/images/signal819/papers/paper-27-34.svg)

<div class="solve-flow" aria-label="推导顺序"><span>数延迟</span><span>补原点零点</span><span>展开比系数</span></div>

## 原理与推导

分子只有一拍延时，分母有两拍。分子分母同乘 \(z^2\) 后，分子自动带一个原点零点，首项增益由方程给定为 1。

\[
H(z)=\frac{z(z-0.65)}{(z-0.3)(z-0.5)}
\]

## 结论与核对

展开分母得 \(z^2-0.8z+0.15\)，故 \(a=-0.8,b=0.15,c=-0.65\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-33/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-35/)

{
  "title": "加上直流与乘载波的区别",
  "description": "西南交通大学 2021 年 · 第四题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱是半宽 40、高 1 的三角形，第一个节点执行 \(y_1=x+1\)，画幅度谱。

![加上直流与乘载波的区别](/images/signal819/papers/paper-26-23.svg)

<div class="solve-flow" aria-label="推导顺序"><span>辨认加法器</span><span>常数变冲激</span><span>原点添箭头</span></div>

## 原理与推导

图中是加法器，时域常量 1 对应频域面积 \(2\pi\) 的冲激。由于傅里叶变换线性，原有连续三角谱完全不动。

## 结论与核对

\[
Y_1=X+2\pi\delta(\omega)
\]

在原点画一根面积 \(2\pi\) 的箭头。不能把面积加到三角峰高上。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-22/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-24/)

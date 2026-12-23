{
  "title": "常数输入相同能否保证滤波器等价",
  "description": "中国石油大学 2021 年 · 第八题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用递推式 \(y[k]=ay[k-1]+bf[k]\) 替代三点滑动平均。对恒定输入 \(f[k]=c\) 要求输出相同，求参数关系。

<div class="solve-flow" aria-label="推导顺序"><span>考察恒定输出</span><span>代入递推</span><span>约束权重</span><span>检查启动差异</span></div>

## 原理与推导

三点窗口若已装满常数，输出恒为 \(c\)。递推器也要保持这个值，代入得到 \(c=ac+bc\)。对任意非零常数都成立，故两个权重之和为 1。若还要求从任意初值收敛，误差满足 \(e[k]=ae[k-1]\)，需要 \(|a|<1\)。

## 结论与核对

\[
a+b=1
\]

这是常值保持条件。若要求零状态阶跃启动过程也一致，首拍要求 \(b=1/3\)，第二拍要求 \(a=1\)，已与常值条件冲突。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-29/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

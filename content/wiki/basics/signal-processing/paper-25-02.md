{
  "title": "时间反折和平移是否线性",
  "description": "西北工业大学 2020 年 · 第一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(T[f](t)=f(1-t)\) 是否为线性系统。

<div class="solve-flow" aria-label="推导顺序"><span>固定读数时刻</span><span>分配加权和</span><span>叠加成立</span></div>

## 原理与推导

系统只改变读取时刻，对输入值本身没有乘方或取绝对值。任意两个输入以及常数 \(a,b\) 满足

\[
T[af+bg](t)=af(1-t)+bg(1-t)
\]

右边正好等于两个单独输出的加权和。

## 结论与核对

满足线性。时间反折会影响时不变性，与是否满足叠加原理是两件事。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-01/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-03/)

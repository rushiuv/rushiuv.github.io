{
  "title": "无失真传输的时域条件",
  "description": "国防科技大学 2021 年 · 第二题第6小题（2）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若连续 LTI 系统对任意输入都实现 \(y(t)=Ax(t-t_0)\)，冲激响应应满足什么条件？

<div class="solve-flow" aria-label="推导顺序"><span>单位冲激测试</span><span>平移并缩放</span><span>卷积验证</span></div>

## 原理与推导

用单位冲激作测试输入，系统只能把冲激移动到 \(t_0\) 并把面积乘上 \(A\)。代回卷积式，恰好只取到 \(t-t_0\) 的输入值。

\[
h(t)=A\delta(t-t_0)
\]

## 结论与核对

\(A\) 非零。若只在指定频带要求无失真，带外仍可有其他响应，此时完整的冲激响应未必是一根冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-21/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-22/)

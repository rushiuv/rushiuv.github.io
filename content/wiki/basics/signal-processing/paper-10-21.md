{
  "title": "无失真传输的两种表达",
  "description": "国防科技大学 2021 年 · 第二题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统无失真传输时，频率响应与冲激响应应满足何种关系？

<div class="solve-flow" aria-label="推导顺序"><span>波形整体延迟</span><span>幅度恒定</span><span>相位线性</span></div>

## 原理与推导

若波形只能整体缩放和延迟，输出应为 \(Ax(t-t_0)\)。傅里叶时移性质直接给出频响，再以冲激作测试输入即可得到时域表达。

\[
H(j\omega)=Ae^{-j\omega t_0},\quad h(t)=A\delta(t-t_0)
\]

## 结论与核对

\(A\ne0\)，因果场合 \(t_0\ge0\)。只传指定频带时，只需在该带内满足频响条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-20/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-22/)

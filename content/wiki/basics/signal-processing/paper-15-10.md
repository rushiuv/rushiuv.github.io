{
  "title": "梯形频响的斜边增益",
  "description": "陆军工程大学 2021 年 · 第二题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入为 \(1+\sin2t+\cos6t\)，实偶频响在零至四为二，四至八线性降为零，之外为零。求输出。

<div class="solve-flow" aria-label="推导顺序"><span>直流乘二</span><span>正弦乘二</span><span>余弦保持</span></div>

## 原理与推导

直流和二弧度分量处于平顶，都放大两倍。六在斜坡中点，增益为一。各处频响均为实正，不引入相移。

## 结论与核对

\[
y=2+2\sin2t+\cos6t.
\]

 不能把斜坡上的分量直接判为阻带。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-09/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-11/)

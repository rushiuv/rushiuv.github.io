{
  "title": "状态排列与反馈符号",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 四1(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求和点 \(v=x-5q_2-6q_1\) 依次通过两级延迟得到 \(q_2,q_1\)，输出为 \(v+q_2\)。写状态方程及输出方程。

<div class="solve-flow" aria-label="推导顺序"><span>当前求和点</span><span>第一延迟</span><span>第二延迟</span><span>两路负反馈</span></div>

## 原理与推导

延迟器下一拍的值等于这一拍的输入。因此 

\[
q_1[k+1]=q_2[k],\quad q_2[k+1]=x[k]-5q_2[k]-6q_1[k].
\]

 输出端把第一延迟器的值再加一次，抵消一部分负反馈。

## 结论与核对

\[
y[k]=x[k]-4q_2[k]-6q_1[k].
\]

 依 \(q_1,q_2\) 排列时状态矩阵第二行是负六、负五，迹为负五，符合系统分母。

---

北京交通大学 2017 · 信号与系统 · 题册第 22 页 · 原题 四1(3) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-36/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-38/)

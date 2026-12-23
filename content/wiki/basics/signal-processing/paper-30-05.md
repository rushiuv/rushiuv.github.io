{
  "title": "三角傅里叶系数的物理含义",
  "description": "中国石油大学 2021 年 · 第一题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

解释周期信号展开为三角傅里叶级数的意义。

<div class="solve-flow" aria-label="推导顺序"><span>提取平均值</span><span>正交投影</span><span>合并为幅相</span><span>叠加谐波</span></div>

## 原理与推导

设周期为 \(T\)，基频角速度 \(\Omega=2\pi/T\)。常数项 \(a_0/2\) 是一周期平均值，余弦与正弦在不同整数倍频率上彼此正交，投影便能分别量出各频率的同相与正交成分。

## 结论与核对

\[
a_n\cos n\Omega t+b_n\sin n\Omega t=A_n\cos(n\Omega t+\phi_n)
\]

其中 \(A_n=\sqrt{a_n^2+b_n^2}\)，非零谐波相位为 \(\operatorname{atan2}(-b_n,a_n)\)。各次谐波相加重建波形，跳点取左右极限均值。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-04/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-06/)

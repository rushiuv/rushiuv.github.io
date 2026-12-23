{
  "title": "连续谱与傅里叶级数的联系",
  "description": "四川大学 2020 年 · 第三题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

比较非周期连续信号的傅里叶变换和周期连续信号的级数系数。

<div class="solve-flow" aria-label="推导顺序"><span>非周期连续谱</span><span>按基频取样</span><span>周期归一化</span></div>

## 原理与推导

级数只在基频的整数倍上给出复权重，非周期信号一般需要连续频率积分。将一个可积波形每隔 \(T\) 叠加，其一周期积分可还原成原波形的全轴积分。

## 结论与核对

\[
a_k=\frac1T F(j2\pi k/T)
\]

频率间距为 \(2\pi/T\)。若改写成周期信号的变换，各冲激面积还要乘 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-15/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-17/)

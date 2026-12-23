{
  "title": "串联 RL 电路的电阻分压",
  "description": "陆军工程大学 2021 年 · 第四题第2小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

一亨电感与二欧电阻串联，输入跨两者，输出取电阻，求频响。

<div class="solve-flow" aria-label="推导顺序"><span>串联阻抗</span><span>求回路电流</span><span>取电阻电压</span></div>

## 原理与推导

电感阻抗为 \(j\omega L\)，串联电流等于总电压除以 \(R+j\omega L\)。在同一电流下，电阻电压为电流乘二。

## 结论与核对

\[
H(j\omega)=\frac2{2+j\omega}.
\]

 直流电感短路，输出等于输入。高频时电流减小，电阻电压趋零。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-23/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-25/)

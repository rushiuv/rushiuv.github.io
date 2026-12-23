{
  "title": "电荷重分配后的电阻电压",
  "description": "昆明理工大学 2021 年 · 第四题第4小题(2a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 F 电容原有电压 \(U_0\)，闭合后与空的 2 F 电容和 1 Ω 电阻并联，求电阻电压。

<div class="solve-flow" aria-label="推导顺序"><span>原始总电荷</span><span>并联均压</span><span>指数放电</span></div>

## 原理与推导

闭合瞬间电阻不能在零时长内带走有限电荷。总电荷 \(U_0\) 由 3 F 电容共享，故初压降至 \(U_0/3\)。随后以时间常数 3 秒自然放电。

## 结论与核对

\[
u_R(t)=\frac{U_0}3e^{-t/3},\quad t>0
\]

初始值来自电荷守恒，不能假定两只理想电容各自保持原电压。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-26/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-28/)

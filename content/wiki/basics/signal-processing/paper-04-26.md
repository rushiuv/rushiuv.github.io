{
  "title": "并联阻容分压",
  "description": "北京邮电大学 2021 年 · 第八题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两组并联阻容 \(R_1\parallel C_1\) 和 \(R_2\parallel C_2\) 串联，输入跨两组，输出跨第二组，求零状态电压传递函数。

<div class="solve-flow" aria-label="推导顺序"><span>并联求导纳</span><span>串联分压</span><span>同乘导纳积</span></div>

## 原理与推导

并联时用导纳相加最省事。令 \(Y_i=1/R_i+sC_i\)。按阻抗分压，第二组的占比为 \((1/Y_2)/(1/Y_1+1/Y_2)\)。

\[
H(s)=\frac{1/R_1+sC_1}{1/R_1+1/R_2+s(C_1+C_2)}
\]

## 结论与核对

分子出现第一组导纳，源于通分。令频率为零，应回到电阻分压 \(R_2/(R_1+R_2)\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-25/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-27/)

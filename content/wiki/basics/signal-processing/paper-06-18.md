{
  "title": "用直流增益识别电路数据矛盾",
  "description": "东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三4 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

电感串联后接电容与 \(2\,\Omega\) 电阻并联，输出取电阻两端。给定 \(U_2/U_1=2/(3s^2+2s+1)\)，求电感和电容。

<div class="solve-flow" aria-label="推导顺序"><span>并联化简</span><span>串联分压</span><span>核对直流</span><span>修订后配系数</span></div>

## 原理与推导

并联阻抗为 \(R/(1+sRC)\)，分压得到 

\[
H=\frac{R}{RLCs^2+Ls+R}.
\]

 直流时电感短路、电容开路，增益必为一，但题面给二，所以按原式无解。

## 结论与核对

若按汇编将常数项改为二，比较一次项有 \(L=2\,\mathrm H\)，再由 \(2LC=3\) 得 \(C=3/4\,\mathrm F\)。此为修订条件下的解。

---

东北大学 2020 · 信号与系统 · 题册第 35 页 · 原题 三4 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-17/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-19/)

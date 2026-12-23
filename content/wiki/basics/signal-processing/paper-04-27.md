{
  "title": "补偿分压器的匹配条件",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 八2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两组并联阻容 \(R_i\parallel C_i\) 串联，均为正值，输出取第二组，求无失真条件。

<div class="solve-flow" aria-label="推导顺序"><span>电阻分压</span><span>对齐电容分压</span><span>时间常数相等</span></div>

## 原理与推导

低频由电阻分配，高频由电容分配。若两端增益不同，波形中的快慢成分比例会改变。一阶分式要成为常数，只需分子分母的常数项比等于一次项比。

\[
\frac{R_2}{R_1+R_2}=\frac{C_1}{C_1+C_2}
\]

## 结论与核对

交叉相乘得 \(R_1C_1=R_2C_2\)。两个时间常数匹配后，整个频带只有固定衰减，无额外延时。

---

北京邮电大学 2021 · 信号与系统 · 题册第 27 页 · 原题 八2 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-26/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-28/)

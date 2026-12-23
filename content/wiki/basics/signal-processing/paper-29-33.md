{
  "title": "相干解调中的固定相位误差",
  "description": "中国科学院大学 2021 年 · 第八题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(s=m(t)\cos\omega_ct\)，接收端乘 \(\cos(\omega_ct+\Delta\varphi)\) 再低通。常数相差会不会失真？

<div class="solve-flow" aria-label="推导顺序"><span>本振相乘</span><span>取出差频</span><span>判断常量是否为零</span><span>校正幅度</span></div>

## 原理与推导

积化和差得到一项二倍载频和一项常数倍基带。滤掉远端分量，剩下

\[
x(t)=\tfrac12m(t)\cos\Delta\varphi
\]

相差只影响固定增益，没有改变波形内部各时刻的比例。

## 结论与核对

若余弦非零，已知相差时可乘 \(2/\cos\Delta\varphi\) 恢复。正交时单路输出为零，无法恢复。靠近正交时也会明显放大噪声。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-32/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-34/)

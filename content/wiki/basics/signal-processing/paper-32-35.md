{
  "title": "消除单次反射需要多长的逆滤波器",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 20(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

给定 \(y[k]=x[k]+0.9x[k-1]\)，设计因果稳定的恢复系统。

<div class="solve-flow" aria-label="推导顺序"><span>接收当前值</span><span>减去预测反射</span><span>存入恢复值</span><span>下一拍复用</span></div>

## 原理与推导

由接收值减去上一拍已恢复值的 0.9 倍即可逐拍恢复。这个反馈会产生无限长的交替衰减尾巴。

\[
H_{\rm inv}(z)=\frac1{1+0.9z^{-1}},\quad |z|>0.9
\]

冲激响应为 \((-0.9)^ku[k]\)，绝对和为 10。

## 结论与核对

因果且稳定。频率接近 \(\pi\) 时原通道只有 0.1 倍，逆系统会放大该频段噪声十倍，精确反演并不保证低噪声。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 20(3) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-34/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

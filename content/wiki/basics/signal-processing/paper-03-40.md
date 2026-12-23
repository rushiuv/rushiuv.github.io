{
  "title": "两抽头逆滤波器消除指数尾巴",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四2(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

采样 \(e^{-t}u(t)\) 得 \(y[k]=a^ku[k]\)，其中 \(a=e^{-T}\) 且首值一。希望经过离散 LTI 系统得到单位脉冲，求频响和脉冲响应。

<div class="solve-flow" aria-label="推导顺序"><span>保留当前拍</span><span>减去衰减后的前拍</span><span>仅剩零拍</span></div>

## 原理与推导

相邻两拍比值恒为 \(a\)，将上一拍乘 \(a\) 再从当前值中减去，所有正拍完全抵消。频域也有 \(Y_dH=1\)，故 

\[
H(e^{j\Omega})=1-ae^{-j\Omega}.
\]

## 结论与核对

\[
h[k]=\delta[k]-a\delta[k-1].
\]

 零拍没有前一项可减，恰好保留一。若零拍采用中值约定，必须重新求逆。

---

北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四2(3) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-39/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-41/)

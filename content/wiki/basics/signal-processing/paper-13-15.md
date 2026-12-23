{
  "title": "回声延迟一个样点的逆滤波",
  "description": "华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 七(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

接收 \(s(t)=x(t)+\alpha x(t-T)\)，按间隔 \(T\) 采样，求消除回声的数字滤波器频响。

<div class="solve-flow" aria-label="推导顺序"><span>延迟一拍</span><span>形成回声谱</span><span>取逆恢复</span></div>

## 原理与推导

采样后回声只落后一拍，故 \(S=(1+\alpha e^{-j\omega})X\)。要恢复原序列，滤波器应逐频率除去这个系数。

\[
H(e^{j\omega})=\frac1{1+\alpha e^{-j\omega}}
\]

## 结论与核对

递推为 \(y[n]=s[n]-\alpha y[n-1]\)。因果稳定实现要求 \(|\alpha|<1\)，若某频率被完全抵消，就不能直接取倒数。

---

华南理工大学 2021 · 信号与系统 · 题册第 63 页 · 原题 七(1) · 条件重述。本卷参考解见答案册 PDF 第 69–74 页。

[← 上一问](/wiki/basics/signal-processing/paper-13-14/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-16/)

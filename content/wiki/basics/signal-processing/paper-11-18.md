{
  "title": "负实极点的直接型反馈结构",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 五1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H(z)=z/[(z+1/2)(z+1/3)]\)，画直接型信号流图。

![负实极点的直接型反馈结构](/images/signal819/papers/paper-11-18.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入与反馈求和</span><span>第一级取输出</span><span>第二级回送</span></div>

## 原理与推导

分子分母同除 \(z^2\)，分子为一拍延迟，分母为 \(1+5z^{-1}/6+z^{-2}/6\)。入口将输入和两条负反馈相加，接两级串联延时。

\[
w[n]=x[n]-5w[n-1]/6-w[n-2]/6
\]

## 结论与核对

输出从第一级延时读出 \(y[n]=w[n-1]\)。两个反馈系数均取负，第二级只参与反馈。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 五1 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-17/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-19/)

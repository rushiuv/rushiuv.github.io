{
  "title": "延迟抽样函数的矩形谱",
  "description": "中国石油大学 2021 年 · 第四题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(\sin[3\pi(t-2)]/[\pi(t-2)]\) 的傅里叶变换。

<div class="solve-flow" aria-label="推导顺序"><span>认出单位矩形</span><span>确定截止角频率</span><span>乘延迟相位</span></div>

## 原理与推导

先逆变换单位高度、边界为 \(\pm3\pi\) 的矩形，积分得到 \(\sin(3\pi t)/(\pi t)\)。把整个函数延后两秒，对应频谱乘单位模相位因子，矩形高度保持不变。

## 结论与核对

\[
X=e^{-j2\omega}\mathbf{1}_{|\omega|<3\pi}
\]

边缘按半值约定取相位因子的一半。

---

[← 上一问](/wiki/basics/signal-processing/paper-30-16/)　[全卷目录](/wiki/basics/signal-processing/paper-30/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-30-18/)

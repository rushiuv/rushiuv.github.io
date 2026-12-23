{
  "title": "抑制载波调制的时域与频域",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 24(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

消息 \(A_0\cos\omega_0t\) 乘载波 \(A_c\cos\omega_ct\)，载频远大于消息频率。求已调信号和谱线。

![抑制载波调制的时域与频域](/images/signal819/papers/paper-01-31.svg)

<div class="solve-flow" aria-label="推导顺序"><span>消息单频</span><span>乘高频载波</span><span>和频与差频</span><span>正负四根谱线</span></div>

## 原理与推导

令 \(K=A_cA_0\)，\(\omega_\pm=\omega_c\pm\omega_0\)。两支余弦相乘会同时生成和频和差频。

\[
s(t)=\tfrac K2(\cos\omega_+t+\cos\omega_-t)
\]

按角频率正变换不带前因子的约定，每支余弦变为一对冲激。

\[
S(\omega)=\tfrac{\pi K}2\sum_{\nu\in\{\omega_+,\omega_-\}}[\delta(\omega-\nu)+\delta(\omega+\nu)]
\]

## 结论与核对

正负各两根，中心没有独立载波。参考解的谱线权重少了本约定下的 \(\pi\)。将四个面积相加再除以 \(2\pi\)，应恢复 \(s(0)=K\)。

---

北京工业大学 2021 · 信号与系统 · 题册第 12 页 · 原题 24(1) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-30/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-32/)

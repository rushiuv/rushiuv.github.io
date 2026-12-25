{
  "title": "一阶差分改变幅度和相位",
  "description": "北京邮电大学 2021 · 第一题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第10小题

已知一离散时间线性时不变系统的单位样值响应为

\[
h(n)=\delta(n)-\delta(n-1)
\]

则信号

\[
x(n)=1+2\sin(0.5\pi n)
\]

 经过该系统的稳态响应为＿＿。

## 解题过程

\[
h[n]=\delta[n]-\delta[n-1]
\]

输入 \(1+2\sin(\pi n/2)\)，求稳态响应。

**第 1 步**　对输入中的每个余弦单独计算。若该频点的稳态存在，幅度乘增益，初相加系统相移。

\[
\begin{aligned}&A\cos(\omega t+\theta)\\&\quad \mapsto A|H(j\omega)|\cos(\omega t+\theta+\arg H(j\omega))\end{aligned}
\]

不同频点要分别代入，再把各路输出相加。

**第 2 步**　当前值减去上一个样点，任何常数都会抵消。

**第 3 步**　正弦对应的复增益为 \(1-e^{-j\pi/2}=1+j\)，模为 \(\sqrt2\)，相位为 \(\pi/4\)。

**第 4 步**

\[
y[n]=2\sqrt2\sin(\pi n/2+\pi/4)
\]

## 作答

代入零号点得二，与 \(x[0]-x[-1]\) 一致。差分还使正弦相位超前。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-09/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-11/)

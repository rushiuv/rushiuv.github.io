{
  "title": "采样指数信号的幅频曲线",
  "description": "北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四2(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将 \(y(t)=e^{-t}u(t)\) 按间隔 \(T>0\) 采样，取 \(y[0]=1\)。求连续谱与 DTFT 的联系并描述幅频图。

![采样指数信号的幅频曲线](/images/signal819/papers/paper-03-39.svg)

<div class="solve-flow" aria-label="推导顺序"><span>零频峰</span><span>半周谷</span><span>整周回峰</span></div>

## 原理与推导

连续谱为 \(Y_c(j\omega)=1/(1+j\omega)\)。采样使其按 \(2\pi/T\) 复制，改用 \(\Omega=\omega T\) 后，频谱对称求和给出跳变中值，故右极限采样还要补半个零拍。

\[
Y_d=\tfrac12+\frac1T\sum_{m\in\mathbb Z}Y_c(j(\Omega-2\pi m)/T).
\]

 直接累加 \(a^ku[k]\)，其中 \(a=e^{-T}\)，得到 \(Y_d=1/(1-ae^{-j\Omega})\)。

## 结论与核对

\[
|Y_d|=(1+a^2-2a\cos\Omega)^{-1/2}.
\]

 每隔 \(2\pi\) 重复，零频峰值 \(1/(1-a)\)，在 \(\pi\) 谷值 \(1/(1+a)\)。若取半值采样则去掉修正项。

---

北京交通大学 2017 · 信号与系统 · 题册第 23 页 · 原题 四2(2) · 条件重述。本卷参考解见答案册 PDF 第 11–18 页。

[← 上一问](/wiki/basics/signal-processing/paper-03-38/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-40/)

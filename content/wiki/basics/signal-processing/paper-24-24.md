{
  "title": "指数级数双边幅谱",
  "description": "西安邮电大学 2021 · 第三题(2a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(2a)

已知周期信号

\[
f(t)=1-\frac12\cos(\frac\pi4t-\frac23\pi)+\frac14\sin(\frac\pi3t-\frac16\pi)
\]

（1）求该周期信号的基波周期 \(T\) 和基波角频率 \(\Omega\)。

（2）画出该周期信号的双边振幅频谱图和相位频谱图。

**本题各问**　[两个角频率决定共同周期](/wiki/basics/signal-processing/paper-24-22/)　·　[基频位置可以没有谱线](/wiki/basics/signal-processing/paper-24-23/)　·　**指数级数双边幅谱**　·　[双边相位怎样处理负幅值](/wiki/basics/signal-processing/paper-24-25/)

## 解题过程

**本问**　指数级数双边幅谱

给

\[
\begin{aligned}&f=1-\cos(\pi t/4-2\pi/3)/2\\&\quad +\sin(\pi t/3-\pi/6)/4\end{aligned}
\]

画双边幅谱。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　基波角频率为 \(\pi/12\)，余弦和正弦分别对应三、四次。

**第 3 步**　每个实谐波的系数模均分给正负两条谱线，直流只出现一次。

![指数级数双边幅谱](/images/signal819/papers/paper-24-24.svg)

## 作答

零频高一，正负三次高四分之一，正负四次高八分之一，其他为零。幅度取模，负号应移入相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-23/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-25/)

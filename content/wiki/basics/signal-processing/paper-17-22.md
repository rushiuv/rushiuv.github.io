{
  "title": "较弱的三角谱尾也限制采样率",
  "description": "南京大学 2021 · 第六题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第六题第2小题

已知时域信号

\[
f(t)=\frac{2\sin100\pi t}{\pi(t-1)}+\frac{\sin^260\pi t}{60\pi^2(t-1)^2}
\]

（1）求信号 \(f(t)\) 的傅里叶变换 \(F(j\omega)\)，并画出 \(F(j\omega)\) 的幅频和相频频谱图。

（2）在满足奈奎斯特抽样定理条件下，对信号 \(f(t)\) 理想抽样，求允许的最大抽样时间间隔 \(T\)。

**本题各问**　[矩形谱和三角谱共同延迟](/wiki/basics/signal-processing/paper-17-21/)　·　**较弱的三角谱尾也限制采样率**

## 解题过程

**本问**　较弱的三角谱尾也限制采样率

某信号的幅谱由半宽 \(100\pi\) 的矩形及半宽 \(120\pi\) 的三角形相加而成。求理想采样最大时间间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　最远非零频率由较宽的三角谱决定。

**第 3 步**　其角频率上限 \(120\pi\) rad/s 对应 60 Hz，频谱复制间隔至少为 120 Hz。

## 作答

\[
T_{\max}=1/120\ \mathrm{s}\approx8.33\ \mathrm{ms}
\]

即使谱尾很低，精确重建也不能直接舍掉。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-21/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-23/)

{
  "title": "从抽样函数读取截止频率",
  "description": "华北电力大学 2021 · 第二题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题

信号

\[
f(t)=\frac{\sin4\pi t}{\pi t}
\]

\(-\infty<t<\infty\)，对该信号取样，求能恢复信号的最大抽样周期＿＿。

## 解题过程

对 \(\sin(4\pi t)/(\pi t)\) 作理想采样，求最大可恢复采样间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　该函数是单位矩形谱在 \([-4\pi,4\pi]\) 上的逆变换。

**第 3 步**　副本中心间隔 \(2\pi/T\) 至少等于总宽 \(8\pi\)，故

\[
T\le 1/4\ \mathrm s.
\]

## 作答

临界值四分之一秒。最高频率是 2 Hz，不能把角频率直接当成赫兹。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-11/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-13/)

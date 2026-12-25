{
  "title": "角采样频率换算成带宽",
  "description": "北京邮电大学 2021 · 第一题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第9小题

信号 \(f(t)\) 为带限信号，若对其采用角频率 \(\omega_s=10^4\pi\) rad/s 抽样可无失真恢复原信号，则信号 \(f(t)\) 的最高允许频率为＿＿ Hz。

## 解题过程

带限基带信号按角频率 \(10^4\pi\) rad/s 采样可以无失真恢复，求最高允许频率的赫兹数。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　每一周有 \(2\pi\) 弧度，先除掉这个换算因子得到 \(5000\) 次每秒。

**第 3 步**　采样谱副本相隔 \(5000\) Hz，原谱向正负两侧各延伸一个带宽。

**第 4 步**

\[
2f_m\leq 5000
\]

## 作答

理论边界为 \(2500\) Hz。恰在边界的正弦可能全部采到零，实际采样需留余量。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-08/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-10/)

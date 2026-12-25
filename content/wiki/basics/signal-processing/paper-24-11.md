{
  "title": "放慢时间后的采样间隔",
  "description": "西安邮电大学 2021 · 第一题第10小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第10小题

设 \(f(t)\) 为带限信号，截止频率为 \(B\) Hz。对 \(f(\frac23t)\) 取样，不发生混叠时的最大间隔 \(T_{\max}=\)＿＿。

## 解题过程

原信号截止 \(B\) Hz，对 \(f(2t/3)\) 采样，求最大不混叠间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　把原来一条频率 \(b\) 的正弦代入，新频率为 \(2b/3\)，最高频降为 \(2B/3\)。

**第 3 步**　奈奎斯特率变为 \(4B/3\)。

## 作答

\[
T_{\max}=3/(4B).
\]

 临界间隔比原先大一半，因为波形变慢。边缘有谱线时应留余量。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-10/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-12/)

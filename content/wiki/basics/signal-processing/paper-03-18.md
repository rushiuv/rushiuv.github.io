{
  "title": "时间采样为何需要限带",
  "description": "北京交通大学 2017 · 第二题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第9小题

信号时域抽样定理的本质内容是＿＿。

## 解题过程

说明时域采样定理的核心与可恢复条件。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　采样相当于乘周期冲激列，频域中原谱按采样角频率平移并叠加。

**第 3 步**　若原谱限于 \([-B,B]\) Hz，每份副本宽度为 \(2B\)。

**第 4 步**

\[
f_s>2B.
\]

 此时可低通分离中心副本，再恢复幅度。

## 作答

时域离散化对应频谱周期化。若副本相叠，同一频点已混入多个未知值，普通低通无法分离。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-17/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-19/)

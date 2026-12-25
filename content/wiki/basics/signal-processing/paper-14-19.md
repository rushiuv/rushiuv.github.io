{
  "title": "调制载频如何从弧度换成千赫",
  "description": "昆明理工大学 2021 · 第二题第9小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第9小题

设 \(f(t)\) 为具有最高频率 \(f_{\max}=3\) kHz 的带限信号，对 \(f(t)\cos(8000\pi t)\) 采样的奈奎斯特取样频率 \(f_s=\)＿＿ kHz。

## 解题过程

基带最高 3 kHz，乘 \(\cos(8000\pi t)\) 后求奈奎斯特采样率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　角频率要除以 \(2\pi\) 才得到每秒周期数，因此载频是 4 kHz。

**第 3 步**　调制把频谱平移到正负 4 kHz，最远端落在 7 kHz。

## 作答

按最高频率的两倍取 14 kHz。汇编把弧度每秒直接加到千赫上，又漏掉了采样率的倍数。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-18/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-20/)

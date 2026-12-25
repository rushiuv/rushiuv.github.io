{
  "title": "两路调制信号的奈奎斯特间隔",
  "description": "国防科技大学 2021 · 第二题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第3小题

对信号

\[
x(t)=\frac{\sin\pi t}t\cos\pi t+\frac{\sin2\pi t}t\sin5\pi t
\]

 进行采样，其奈奎斯特间隔为＿＿秒。

## 解题过程

求

\[
(\sin\pi t/t)\cos\pi t+(\sin2\pi t/t)\sin5\pi t
\]

 的奈奎斯特间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　第一路原半带宽为 \(\pi\)，搬移后最高到 \(2\pi\)。

**第 3 步**　第二路原半带宽为 \(2\pi\)，中心搬到 \(\pm5\pi\)，最高到 \(7\pi\)。

**第 4 步**　两项在最高边沿不抵消。

**第 5 步**

\[
T_N=\frac{\pi}{7\pi}=\frac17\ \mathrm{s}
\]

## 作答

最高频率是 \(3.5\) Hz，不能把载频本身当作频带上沿。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-17/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-19/)

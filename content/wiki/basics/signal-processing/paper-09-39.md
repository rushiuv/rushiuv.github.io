{
  "title": "复基带的最大采样周期",
  "description": "广州大学 2021 · 第四题第4小题(2) · 解答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 解答题 · 第四题第4小题(2)

如图（a）一采样系统，\(x(t)\) 是实信号，且其频谱函数为 \(X(j\omega)\)，如图（b）。频率 \(\omega_0\) 选为

\[
\omega_0=\frac12(\omega_1+\omega_2)
\]

低通滤波器 \(H(j\omega)\) 的截至频率为

\[
\omega_c=\frac12(\omega_2-\omega_1)
\]

（1）画出输出 \(x_2(t)\) 的频谱 \(X_2(j\omega)\)。

（2）确定最大采样周期 \(T\)，以使得 \(x(t)\) 可以从 \(x_p(t)\) 恢复。

![题图](/images/signal819/diagrams/09-38.svg)

**本题各问**　[复数混频把正带移到零频](/wiki/basics/signal-processing/paper-09-38/)　·　**复基带的最大采样周期**

## 解题过程

**本问**　复基带的最大采样周期

实信号正频带为 \([\omega_1,\omega_2]\)，移到零频并滤除负频镜像后做复数采样。求可恢复原信号的最大间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　移频后总谱宽 \(\omega_2-\omega_1\)，相邻副本间距 \(2\pi/T\) 至少与之相等。

**第 3 步**　重构时先取出中心谱并补回采样倍率，再向右搬回原中心，以共轭镜像补负频。

## 作答

\[
T_{\max}=\frac{2\pi}{\omega_2-\omega_1}.
\]

 这是理想限带临界值，实际留保护带。必须同时保留实部和虚部。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-38/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-40/)

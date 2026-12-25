{
  "title": "压缩信号叠加后的采样上限",
  "description": "北京交通大学 2017 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

若 \(x(t)\) 的最高角频率为 \(\omega_m\)，则对 \(x(t)+x(5t)\) 抽样，其频谱不混叠的最大抽样间隔 \(T_{\max}=\)＿＿ s。

## 解题过程

若 \(x(t)\) 的最高角频率为 \(\omega_m\)，求采样 \(x(t)+x(5t)\) 时避免混叠的最大间隔。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　时间压缩五倍让频谱扩展五倍，幅度因子 \(1/5\) 不改变支撑。

**第 3 步**　复制间距至少要覆盖正负两侧总宽度，故

\[
2\pi/T_s\ge10\omega_m.
\]

## 作答

理论上限 \(\pi/(5\omega_m)\) 秒。若边缘有谱线要严格小于上限，防止正负谱线重合。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-11/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-13/)

{
  "title": "双边频谱和最高频率",
  "description": "广州大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

已知信号 \(f(t)\) 的频谱函数在（−500 Hz，500 Hz）区间内不为零，现对 \(f(t)\) 进行理想取样，则奈奎斯特取样频率为＿＿ Hz。

## 解题过程

实信号仅在负五百至正五百赫兹内占有频谱，求奈奎斯特采样频率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　相邻谱副本间距为采样频率。

**第 3 步**　原谱总宽度 \(500-(-500)=1000\) Hz，故临界时相邻中心至少相距这个宽度。

## 作答

答案 1000 Hz。不能再把双边总宽度当最高频率乘二。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-14/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-16/)

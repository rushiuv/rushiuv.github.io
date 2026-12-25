{
  "title": "压缩信号与平方信号相乘后的采样",
  "description": "南昌大学 2021 · 第一题第8小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第8小题

已知有限频带信号 \(f(t)\) 的最高频率为 \(f_m\) Hz，若对 \(f_1(t)=f(4t)f^2(t)\) 进行时域采样，使频谱不发生混叠的奈奎斯特频率是＿＿ Hz。

## 解题过程

\(f\) 最高频率 \(f_m\) Hz，求 \(f(4t)f^2(t)\) 的奈奎斯特采样频率。

**第 1 步**　先在连续频率轴上找到处理后信号的最高频率。基带信号的两份相邻谱副本刚好不重叠时满足

\[
\Omega_s=2\Omega_m,\qquad T_s=\frac{2\pi}{\Omega_s}
\]

若用赫兹计算，则对应 \(f_s=2f_m\)。端点若有离散谱线，实际取样须避免两条谱线重合。

**第 2 步**　时间压缩四倍，第一项频谱上界变为 \(4f_m\)。

**第 3 步**　平方等于信号与自身点乘，频域卷积上边界可达 \(2f_m\)。

**第 4 步**　两项再乘一次，频率边界再相加。

**第 5 步**

\[
f_s=2(4f_m+2f_m)=12f_m
\]

## 作答

这是按最大可能带宽算出的理论采样率，不能把两个带宽简单取最大值。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-07/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-09/)

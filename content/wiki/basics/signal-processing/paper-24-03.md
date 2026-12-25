{
  "title": "周期冲激列的实三角级数",
  "description": "西安邮电大学 2021 · 第一题第3小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题

已知冲激序列

\[
\delta_T(t)=\sum_{n=-\infty}^{\infty}\delta(t-nT)
\]

其三角函数形式的傅里叶级数为＿＿。

## 解题过程

求 \(\sum_n\delta(t-nT)\) 的三角形式傅里叶级数。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　对原点对称的一周期内只有一个冲激，指数系数 \(C_k=1/T\) 对所有整数成立。

**第 3 步**　正负谐波相加成余弦，直流不翻倍。

## 作答

\[
\delta_T=\frac1T+\frac2T\sum_{k=1}^\infty\cos(2\pi kt/T).
\]

 等式按广义函数理解。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-02/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-04/)

{
  "title": "压缩和平移对带宽的影响",
  "description": "昆明理工大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

已知 \(f(t)\) 的频带宽度是 \(\Delta\omega\)，那么信号 \(f(2t-4)\) 的频带宽度是（　）。

**A.** \(4\Delta\omega\)

**B.** \(\Delta\omega\)

**C.** \(2\Delta\omega\)

**D.** \(\Delta\omega/2\)

## 解题过程

\(f(t)\) 的带宽为 \(\Delta\omega\)，求 \(f(2t-4)\) 的带宽。

**第 1 步**　对时间表达式提取倍数。

\[
f(2(t-2))\longleftrightarrow \tfrac12 e^{-j2\omega}F(j\omega/2)
\]

幅度减半不代表带宽减半。要让频率自变量回到原端点，外部频率需乘二。

**第 2 步**　改写为 \(f(2(t-2))\)，先加速两倍，再延迟两秒。

**第 3 步**　频谱为

\[
F(j\omega/2)e^{-j2\omega}/2
\]

相位因子模为 1，频率边界全部扩大两倍。

## 作答

选 C，带宽为 \(2\Delta\omega\)。幅度折半与频带变宽是两件事。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-02/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-04/)

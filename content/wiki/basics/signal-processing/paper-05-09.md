{
  "title": "信号放慢三倍能把采样间隔放大多少",
  "description": "电子科技大学 2021 · 第一题第9小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第9小题

已知信号 \(x(t)\) 频谱的最高频率为 \(\omega_M\)，对信号 \(x(t/3)\) 采样需满足的奈奎特最大采样间隔 \(T_{\max}\) 等于（　）。

**A.** \(\pi/(3\omega_M)\)

**B.** \(3\pi/\omega_M\)

**C.** \(6\pi/\omega_M\)

**D.** \(2\pi/\omega_M\)

## 解题过程

原信号最高角频率 \(\omega_M\)，求 \(x(t/3)\) 的奈奎斯特采样间隔。

**第 1 步**　由时间尺度变换得到新频谱。

\[
x(t/3)\longleftrightarrow 3X(j3\omega)
\]

原来位于最高角频率处的谱线移到三分之一处。将新的带宽代入采样角频率下界，再用周期等于两倍圆周率除以角频率换算。

**第 2 步**　时间拉长三倍，单个周期也拉长三倍，所以角频率上限降至 \(\omega_M/3\)。

**第 3 步**　要让相邻复制谱的间隔至少等于总宽度，需要 \(2\pi/T\ge2\omega_M/3\)。

## 作答

选 B，

\[
T_{\max}=3\pi/\omega_M
\]

这是理论边界，有端点谱线时需留裕量，避免正负频率在边界重合。

---

[← 上一问](/wiki/basics/signal-processing/paper-05-08/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-10/)

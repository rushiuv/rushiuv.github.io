{
  "title": "十千赫基带的采样周期上限",
  "description": "昆明理工大学 2021 · 第一题第8小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第8小题

连续信号 \(f(t)\) 的占有频带为 0～10 kHz，经均匀采样后构成一离散时间信号。为保证能够从离散时间信号恢复原信号 \(f(t)\)，则采样周期的值最大不得超过（　）。

**A.** \(10^{-4}\) s

**B.** \(10^{-5}\) s

**C.** \(5\times10^{-5}\) s

**D.** \(10^{-3}\) s

## 解题过程

连续信号频带从零到 10 kHz，求可重建的采样周期理论上限。

**第 1 步**　一周期内至少取得两点，按理想带限上界计算。

\[
f_s\ge 2\times10^4\ {\rm Hz},\qquad T_s\le5\times10^{-5}\ {\rm s}
\]

即 50 微秒，注意不要把毫秒和微秒混用。

**第 2 步**　实信号双侧谱宽 20 kHz。

**第 3 步**　均匀采样使频谱以采样率为间隔复制，为避免重叠，采样率至少需要 20000 Hz，周期取其倒数。

## 作答

选 C，

\[
T_{\max}=5\times10^{-5}\ \mathrm{s}
\]

即 50 μs。若端点有独立正弦谱线，实际应选更短周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-07/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-09/)

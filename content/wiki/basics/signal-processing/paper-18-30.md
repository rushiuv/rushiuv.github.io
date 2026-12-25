{
  "title": "补零会引起混叠吗",
  "description": "清华大学 2022 · 第二题第5小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第5小题(3)

连续信号 \(x(t)\) 的最高频率为 40 Hz，对 \(x(t)\) 抽样得 \(x(n)\)，现用 \(f=100\) Hz 抽样，抽样时长为 2 秒。

（1）求 \(x(n)\) 长度。（2）写出 \(X(k)\) 表达式。（3）若对 \(x(n)\) 序列补上 200 个零，进行 DFT 得 \(X_1(k)\)，\(X_1(k)\) 是否有频率混叠？（4）求 \(X(100)\)、\(X_1(100)\) 对应的实际频率。

**本题各问**　[两秒采样有多少点](/wiki/basics/signal-processing/paper-18-28/)　·　[两百点离散傅里叶变换](/wiki/basics/signal-processing/paper-18-29/)　·　**补零会引起混叠吗**　·　[原序列第一百号频点](/wiki/basics/signal-processing/paper-18-31/)　·　[补零后同一下标对应什么频率](/wiki/basics/signal-processing/paper-18-32/)

## 解题过程

**本问**　补零会引起混叠吗

原信号最高 40 Hz，以 100 Hz 录两秒，再补 200 个零作 DFT，是否混叠？

**第 1 步**　先区分实际记录长度和变换点数。

\[
N_0=100\times2=200
\]

补零后变换点数加倍，但采样间隔仍为 0.01 秒。第 \(k\) 个频点的位置按 \(k f_s/N\) 计算，其中 \(N\) 取本次变换点数。

**第 2 步**　采样时的奈奎斯特上限是 50 Hz，高于最高频率。

**第 3 步**　尾部补零未改变真实采样间隔，只将有限记录的 DTFT 从每 0.5 Hz 读取一次改为每 0.25 Hz 一次。

## 作答

不引入新混叠。加密网格不能增加实测时长，窗截断的泄漏依然可能存在。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-29/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-31/)

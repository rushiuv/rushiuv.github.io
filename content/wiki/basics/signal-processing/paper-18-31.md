{
  "title": "原序列第一百号频点",
  "description": "清华大学 2022 · 第二题第5小题(4a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第5小题(4a)

连续信号 \(x(t)\) 的最高频率为 40 Hz，对 \(x(t)\) 抽样得 \(x(n)\)，现用 \(f=100\) Hz 抽样，抽样时长为 2 秒。

（1）求 \(x(n)\) 长度。（2）写出 \(X(k)\) 表达式。（3）若对 \(x(n)\) 序列补上 200 个零，进行 DFT 得 \(X_1(k)\)，\(X_1(k)\) 是否有频率混叠？（4）求 \(X(100)\)、\(X_1(100)\) 对应的实际频率。

**本题各问**　[两秒采样有多少点](/wiki/basics/signal-processing/paper-18-28/)　·　[两百点离散傅里叶变换](/wiki/basics/signal-processing/paper-18-29/)　·　[补零会引起混叠吗](/wiki/basics/signal-processing/paper-18-30/)　·　**原序列第一百号频点**　·　[补零后同一下标对应什么频率](/wiki/basics/signal-processing/paper-18-32/)

## 解题过程

**本问**　原序列第一百号频点

采样率 100 Hz，长度 200，求 \(X[100]\) 的物理频率。

**第 1 步**　先区分实际记录长度和变换点数。

\[
N_0=100\times2=200
\]

补零后变换点数加倍，但采样间隔仍为 0.01 秒。第 \(k\) 个频点的位置按 \(k f_s/N\) 计算，其中 \(N\) 取本次变换点数。

**第 2 步**　网格间距为 \(100/200=0.5\) Hz。

**第 3 步**　从下标零起，第一百号对应 \(100\times0.5=50\) Hz。

## 作答

答案 50 Hz，位于数字频率 \(\pi\)。正负五十在该采样率下等价，该频点存在不代表原信号含这一分量。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-30/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-32/)

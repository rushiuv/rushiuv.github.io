{
  "title": "两秒采样有多少点",
  "description": "清华大学 2022 · 第二题第5小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第5小题(1)

连续信号 \(x(t)\) 的最高频率为 40 Hz，对 \(x(t)\) 抽样得 \(x(n)\)，现用 \(f=100\) Hz 抽样，抽样时长为 2 秒。

（1）求 \(x(n)\) 长度。（2）写出 \(X(k)\) 表达式。（3）若对 \(x(n)\) 序列补上 200 个零，进行 DFT 得 \(X_1(k)\)，\(X_1(k)\) 是否有频率混叠？（4）求 \(X(100)\)、\(X_1(100)\) 对应的实际频率。

**本题各问**　**两秒采样有多少点**　·　[两百点离散傅里叶变换](/wiki/basics/signal-processing/paper-18-29/)　·　[补零会引起混叠吗](/wiki/basics/signal-processing/paper-18-30/)　·　[原序列第一百号频点](/wiki/basics/signal-processing/paper-18-31/)　·　[补零后同一下标对应什么频率](/wiki/basics/signal-processing/paper-18-32/)

## 解题过程

**本问**　两秒采样有多少点

连续信号最高 40 Hz，以 100 Hz 采样两秒，求序列长度。

**第 1 步**　以第零拍为起点，在半开记录区间 \(0\le t<2\) 内列采样时刻。

\[
t_n=n/100,\qquad 0\le n<200
\]

最后一个时刻为 1.99 秒，两秒整属于下一段。

**第 2 步**　采样周期为 0.01 秒，按半开窗 \([0,2)\)，采样时刻为零、0.01、一直到 1.99 秒。

**第 3 步**

\[
N=f_sT=100\times2=200.
\]

## 作答

共 200 点。若另行包含终点，会和下一段记录的起始样本重复。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-27/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-29/)

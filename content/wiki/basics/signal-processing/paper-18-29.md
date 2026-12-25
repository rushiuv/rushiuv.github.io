{
  "title": "两百点离散傅里叶变换",
  "description": "清华大学 2022 · 第二题第5小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第二题第5小题(2)

连续信号 \(x(t)\) 的最高频率为 40 Hz，对 \(x(t)\) 抽样得 \(x(n)\)，现用 \(f=100\) Hz 抽样，抽样时长为 2 秒。

（1）求 \(x(n)\) 长度。（2）写出 \(X(k)\) 表达式。（3）若对 \(x(n)\) 序列补上 200 个零，进行 DFT 得 \(X_1(k)\)，\(X_1(k)\) 是否有频率混叠？（4）求 \(X(100)\)、\(X_1(100)\) 对应的实际频率。

**本题各问**　[两秒采样有多少点](/wiki/basics/signal-processing/paper-18-28/)　·　**两百点离散傅里叶变换**　·　[补零会引起混叠吗](/wiki/basics/signal-processing/paper-18-30/)　·　[原序列第一百号频点](/wiki/basics/signal-processing/paper-18-31/)　·　[补零后同一下标对应什么频率](/wiki/basics/signal-processing/paper-18-32/)

## 解题过程

**本问**　两百点离散傅里叶变换

以 100 Hz 采两秒得到 \(x[n]\)，写 DFT 的表达式。

**第 1 步**　每个复指数前进一步的相位增量为 \(-2\pi k/200\)。例如首个频点所有权重都是 1，第二个频点在 200 个样本内恰好转过一整圈。

\[
X[0]=\sum_{n=0}^{199}x[n]
\]

**第 2 步**　每个频点将全部两百个样本投影到一个离散复指数上。

**第 3 步**　频率序号增加一，对应基函数在窗口中多转一圈。

## 作答

\[
X[k]=\sum_{n=0}^{199}x[n]e^{-j2\pi kn/200},\quad 0\le k<200.
\]

 汇编上限 99 仅包含一半记录，应为 199。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-28/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-30/)

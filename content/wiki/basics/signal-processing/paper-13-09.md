{
  "title": "低通只剩平均值",
  "description": "华南理工大学 2021 · 第四题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(2)

已知连续时间周期信号 \(x(t)\)，其周期为 \(T=3\)，其傅里叶级数系数为 \(a_k\)，并满足下述条件。① \(a_k=a_{k+2}\)。② \(a_k=a_{-k}\)。③

\[
\int_{-0.5}^{0.5}x(\tau)d\tau=1
\]

④

\[
\int_{0.5}^{2}x(\tau)d\tau=3
\]

（1）求 \(x(t)\)。

（2）求 \(x(t)\) 通过某连续时间低通滤波器 \(H(j\omega)\) 后的输出 \(y(t)\)，已知 \(H(j\omega)\) 的截止频率

\[
\omega_c=\frac\pi2
\]

幅值为 1。

**本题各问**　[周期系数对应的冲激列](/wiki/basics/signal-processing/paper-13-08/)　·　**低通只剩平均值**

## 解题过程

**本问**　低通只剩平均值

周期三的冲激列每周期含权重一、三，时刻分别为零和一点五。通过截止 \(\pi/2\) 的单位增益理想低通，求输出。

**第 1 步**　基波角频率为 \(2\pi/3\)，已经大于截止角频率 \(\pi/2\)，故只有直流能通过。每周期冲激面积之和是 4，除以周期 3 就得到直流系数。

**第 2 步**　第一对非零谐波在 \(\pm2\pi/3\)，已超过截止频率。

**第 3 步**　唯一能通过的是零频，权重由一周期总面积除以周期得到。

**第 4 步**

\[
y(t)=a_0=(1+3)/3=4/3
\]

## 作答

输出为常数。若从傅里叶变换读直流冲激，先将其面积除以 \(2\pi\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-08/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-10/)

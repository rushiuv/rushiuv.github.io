{
  "title": "抽样函数平方使带宽加倍",
  "description": "东北大学 2020 · 第二题第4小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第二题第4小题

对信号

\[
f(t)=\mathrm{Sa}(50t)+\mathrm{Sa}^2(60t)
\]

 进行抽样，则其最低抽样频率为（　）。

**A.** \(60/\pi\)

**B.** \(1000/\pi\)

**C.** \(120/\pi\)

**D.** \(160/\pi\)

## 解题过程

设

\[
\mathrm{Sa}(v)=\sin v/v
\]

求

\[
\mathrm{Sa}(50t)+\mathrm{Sa}^2(60t)
\]

 的奈奎斯特采样频率。

**第 1 步**　两个基本矩形谱的半宽分别是 50 和 60。第二项平方后，卷积支撑的上端点相加。

\[
\omega_m=\max(50,60+60)=120\ \mathrm{rad/s}
\]

\[
f_s=\frac{2\omega_m}{2\pi}=\frac{120}{\pi}\ \mathrm{Hz}
\]

**第 2 步**　第一项是角频率截止于 50 的矩形谱。

**第 3 步**　第二项是两个截止于 60 的矩形谱卷积，非零区的边界相加到 120。

**第 4 步**　两项相加取较宽者。

**第 5 步**

\[
f_s=2\frac{120}{2\pi}=\frac{120}{\pi}\ \mathrm{Hz}.
\]

## 作答

选 C。时间平方导致卷积，不能把第二项仍按 60 rad/s 处理。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-08/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-10/)

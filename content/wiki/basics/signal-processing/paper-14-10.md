{
  "title": "两个平移信号相乘后的采样率",
  "description": "昆明理工大学 2021 · 第一题第10小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第10小题

假设信号 \(f_1(t)\) 和 \(f_2(t)\) 的奈奎斯特取样频率分别为 \(\omega_1\) 和 \(\omega_2\)，则信号

\[
f(t)=f_1(t+2)f_2(t+1)
\]

 的奈奎斯特取样频率为（　）。

**A.** \(\omega_1\)

**B.** \(\omega_2\)

**C.** \(\omega_1\omega_2\)

**D.** \(\omega_1+\omega_2\)

## 解题过程

两低通信号各自的奈奎斯特角采样频率为 \(\omega_1,\omega_2\)，求 \(f_1(t+2)f_2(t+1)\) 对应要求。

**第 1 步**　两个原带宽分别是各自临界采样角频率的一半。平移不改变这个界，频域卷积的端点相加。

\[
\Omega_m=\omega_1/2+\omega_2/2
\]

再乘二得到乘积信号的临界采样角频率。

**第 2 步**　平移只改相位。

**第 3 步**　两个信号的最高角频率是各自奈奎斯特率的一半。

**第 4 步**　时域相乘变成频域卷积，最远频率为两者上限之和。

## 作答

选 D，按带宽上界

\[
\omega_s=\omega_1+\omega_2
\]

不能把两个频率相乘，量纲也不符合。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-09/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-11/)

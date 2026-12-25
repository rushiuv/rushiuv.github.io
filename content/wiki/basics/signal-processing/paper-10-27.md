{
  "title": "全波整流产生多少直流",
  "description": "国防科技大学 2021 · 第三题第3小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(1)

一个系统的输入输出关系可以描述为 \(y(t)=|x(t)|\)，若输入信号 \(x(t)=\cos t\)。

（1）分别求输入信号 \(x(t)\) 和输出信号 \(y(t)\) 的直流分量的幅度。

（2）输出信号 \(y(t)\) 含有哪些频率分量？试写出它们的频率。

**本题各问**　**全波整流产生多少直流**　·　[整流后出现哪些谱线](/wiki/basics/signal-processing/paper-10-28/)

## 解题过程

**本问**　全波整流产生多少直流

输入 \(x(t)=\cos t\)，输出 \(y(t)=|x(t)|\)，分别求直流分量。

**第 1 步**　先由周期求基波角频率，再在任一完整周期内投影。

\[
\omega_0=\frac{2\pi}{T},\qquad c_k=\frac1T\int_{t_0}^{t_0+T}x(t)e^{-jk\omega_0t}dt
\]

零次系数为平均值。实信号的正负频率系数互为共轭，合成实余弦时要同时计入两项。

**第 2 步**　输入正负半周相消，平均值为零。

**第 3 步**　整流后以 \(\pi\) 为周期，选择余弦非负的一段即可积分。

**第 4 步**

\[
Y_0=\frac1\pi\int_{-\pi/2}^{\pi/2}\cos t\,dt=\frac2\pi
\]

## 作答

输入直流零、输出直流 \(2/\pi\)。整流保留平方值，却改变波形平均值。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-26/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-28/)

{
  "title": "矩形脉冲列的第一缺谱位置",
  "description": "陆军工程大学 2021 · 第一题第3小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第3小题

已知周期信号 \(f(t)\) 的时域波形如图 1 所示，则其谱线第一个过零点频率为（　）。

**A.** 250 Hz

**B.** 500 Hz

**C.** \(500\pi\) Hz

**D.** 1000 Hz

![题图](/images/signal819/diagrams/15-03.svg)

## 解题过程

单位矩形脉冲从负一到正一毫秒，每四毫秒重复。求正频率第一个谱零点。

**第 1 步**　脉宽为 2 毫秒。矩形脉冲的变换在非零整数倍脉宽倒数处为零。

\[
\begin{aligned}&f_0=1/0.004=250\ {\rm Hz},\\&\quad f_z=1/0.002=500\ {\rm Hz}\end{aligned}
\]

所以基波存在，第一次缺失的是第二次谐波。

**第 2 步**　周期决定线距 \(1/T=250\) Hz，脉宽决定包络零点。

**第 3 步**　宽 \(\tau=2\) ms 的脉冲积分产生

\[
\sin(\pi f\tau)/(\pi f\tau)
\]

非零首根为 \(1/\tau\)。

## 作答

选 B，500 Hz。该处对应二次谐波，不能把基频和第一零点混淆。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-02/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-04/)

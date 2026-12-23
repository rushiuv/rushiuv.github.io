{
  "title": "三种频率通过四抽头滤波器",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四6(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(1+2\cos(200\pi t)+3\cos(400\pi t)\) 按 600 Hz 采样，送入抽头 1、2、2、1 的 FIR，求稳态输出。

<div class="solve-flow" aria-label="推导顺序"><span>采样换频率</span><span>计算三点增益</span><span>去掉零点谐波</span><span>合成稳态</span></div>

## 原理与推导

采样后两条数字频率为 \(\pi/3,2\pi/3\)。代入抽头多项式 \(1+2q+2q^2+q^3=(1+q)(1+q+q^2)\)，其中 \(q=e^{-j\omega}\)。直流增益 6，第一频率增益 \(-2\sqrt3j\)，第二频率正好遇零点。

## 结论与核对

\[
y[k]=6+4\sqrt3\sin(\pi k/3)
\]

第一频率滞后四分之一周期，第二频率完全消失。代入第零拍可核得输出为 6。

---

昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四6(2) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-32/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

{
  "title": "连续频率换成每拍相位",
  "description": "国防科技大学 2021 · 第一题第7小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第7小题

对信号 \(x(t)=\sin200\pi t\) 以抽样频率 1000 Hz 对其进行理想抽样，得到的离散序列为（　）。

**A.** \(\sin1000\pi n\)

**B.** \(\sin0.1\pi n\)

**C.** \(\sin0.2\pi n\)

**D.** \(\sin0.5\pi n\)

## 解题过程

以 \(1000\) Hz 对 \(\sin(200\pi t)\) 采样，求样值序列。

**第 1 步**　将采样时刻代入正弦相位。

\[
t_n=n/1000,\qquad 200\pi t_n=\pi n/5
\]

若写成每拍 \(0.2\) 弧度就漏掉了圆周率。

**第 2 步**　每个采样间隔为千分之一秒，代入 \(t=n/1000\)。

**第 3 步**　角频率乘采样周期才是每拍增加的相位。

**第 4 步**

\[
x[n]=\sin(0.2\pi n)
\]

## 作答

选 C。每十拍正好一周，与原信号一百赫兹相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-06/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-08/)

{
  "title": "抗混叠与重建滤波器能否选同一款",
  "description": "四川大学 2020 · 第三题第6小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第6小题

图 1 为“信号采样与恢复”原理图，\(x(t)\) 和 \(y(t)\) 为输入、输出模拟信号，\(F_1\) 和 \(F_2\) 为滤波，\(k\) 为理想冲激采样器。如果采样间隔为 1 ms，在如下提供的 5 个滤波器中选用两只分别作为 \(F_1\) 和 \(F_2\)（要求每种只能用一次），使输出端恢复出原信号，该如何选择，请说明理由。其中 \(f_c\) 为截止频率。

（1）高通滤波器 2 kHz；（2）低通滤波器 2 kHz；（3）低通滤波器 1 kHz；（4）低通滤波器 0.5 kHz；（5）低通滤波器 0.2 kHz。

![题图](/images/signal819/diagrams/20-21.svg)

## 解题过程

采样周期 1 ms，可用 2 kHz 高通及截止 2、1、0.5、0.2 kHz 的低通各一次，选采样前后两只滤波器。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　采样率是 1 kHz。

**第 3 步**　先用 0.2 kHz 低通限制输入，最近复制谱从 0.8 kHz 开始。

**第 4 步**　再用 0.5 kHz 低通通过原带且阻断副本，留有过渡空间。

## 作答

选第 5 和第 4 款。恢复幅度还需补偿冲激采样比例。若输入本来超过 0.2 kHz，此方案只保证恢复预滤后的信号。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-20/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-22/)

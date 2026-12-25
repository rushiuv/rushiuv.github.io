{
  "title": "低通截止决定最大采样周期",
  "description": "国防科技大学 2021 · 第一题第14小题 · 选择题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 选择题 · 第一题第14小题

已知连续时间信号 \(x(t)\) 是某个截止频率为 \(\omega_c=1000\pi\) rad/s 的理想低通滤波器的输出信号，若以采样间隔 \(T\) 为（　）对 \(x(t)\) 进行理想采样，能保证 \(x(t)\) 由采样点恢复。

**A.** \(0.5\times10^{-3}\) s

**B.** \(2\times10^{-3}\) s

**C.** \(4\times10^{-3}\) s

**D.** \(1.5\times10^{-3}\) s

## 解题过程

理想低通截止角频率为 \(1000\pi\) rad/s，输出可用哪些间隔无失真采样？备选为 \(0.5,2,4,1.5\) ms。

**第 1 步**　先换算成赫兹再求临界采样周期。

\[
f_m=\frac{1000\pi}{2\pi}=500\ {\rm Hz},\qquad T_s\le1\ {\rm ms}
\]

逐一换到毫秒，只有小于或等于该界的间隔才可能满足。

**第 2 步**　带宽换算为 \(500\) Hz。

**第 3 步**　要使复制的双边谱不重叠，采样频率至少达到一千赫兹，采样间隔相应至多一毫秒。

**第 4 步**

\[
T_{\max}=\pi/(1000\pi)=0.001\ \mathrm{s}
\]

## 作答

选 A，半毫秒。更长的给定间隔均产生频带重叠风险。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-13/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-15/)

{
  "title": "高通滤波后保留哪条谱线",
  "description": "北京交通大学 2017 · 第三题第5小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第5小题(1)

已知某离散时间 LTI 系统 \(H(z)\) 的频率响应 \(H(e^{j\Omega})\) 如图 2 所示。

（1）若输入

\[
\begin{aligned}x[k]&=5+3\sin(0.3\pi k)\\&\quad+2\cos(0.7\pi k),\quad -\infty<k<\infty\end{aligned}
\]

试求该系统的输出 \(y[k]\)。

（2）试画出离散系统 \(G(z)=H(z)H(z^2)\) 的频率响应 \(G(e^{j\Omega})\)。

![题图](/images/signal819/diagrams/03-31.svg)

**本题各问**　**高通滤波后保留哪条谱线**　·　[倍角频率的周期折返](/wiki/basics/signal-processing/paper-03-32/)

## 解题过程

**本问**　高通滤波后保留哪条谱线

主值区间中 \(|\Omega|>\pi/2\) 增益一，其余为零。输入

\[
5+3\sin(0.3\pi k)+2\cos(0.7\pi k)
\]

求双边序列输出。

**第 1 步**　以 \(\pi\) 为单位列频率绝对值，依次为 0、0.3、0.7。题给截止值为 0.5，因此这三项分别乘 0、0、1。正负频率的增益相同，合并时不产生附加相位。

**第 2 步**　LTI 系统对复指数只改变复增益。

**第 3 步**　常数在零频，正弦占据 \(\pm0.3\pi\)，都被阻断。

**第 4 步**　余弦的两个频率都在通带，增益为实数一，幅相不变。

## 作答

\[
y[k]=2\cos(0.7\pi k).
\]

 双边稳态输入无需乘阶跃，否则会额外引入启动频谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-30/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-32/)

{
  "title": "升余弦脉冲的五个定位点",
  "description": "北京邮电大学 2021 · 第三题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第1小题

升余弦脉冲定义为

\[
x(t)=\tfrac12[1+\cos(\omega t)][u(t+\tfrac\pi\omega)-u(t-\tfrac\pi\omega)]
\]

（1）画出 \(x(t)\) 的波形图。

（2）求该信号的能量。

（3）请画出信号

\[
y(t)=x(t)\delta(t-\frac\pi{2\omega})
\]

 的波形图。

**本题各问**　**升余弦脉冲的五个定位点**　·　[升余弦脉冲能量](/wiki/basics/signal-processing/paper-04-17/)　·　[冲激采样后的箭头权重](/wiki/basics/signal-processing/paper-04-18/)

## 解题过程

**本问**　升余弦脉冲的五个定位点

\(\omega>0\)，在 \(|t|\le\pi/\omega\) 取

\[
x(t)=(1+\cos\omega t)/2
\]

窗外为零。画脉冲。

**第 1 步**　令 \(a=\pi/\omega\)，积分只在 \([-a,a]\) 上进行。余弦在区间内恰好完成一周，故其积分为零，平方的平均值为二分之一。

\[
\int_{-a}^a\cos^2(\omega t)dt=a
\]

把这一结果分别代入面积、能量或频谱的零频检验。

**第 2 步**　横轴改用 \(\theta=\omega t\)，窗内恰好是一整周期余弦。

**第 3 步**　将余弦缩小一半再上移半格，负峰刚好贴住零轴。

**第 4 步**

\[
x(0)=1,\quad x(\pm\pi/(2\omega))=1/2
\]

![升余弦脉冲的五个定位点](/images/signal819/papers/paper-04-16.svg)

## 作答

从左端零开始，依次通过半高、峰顶、半高，回到右端零。两端斜率也是零，接入水平轴时没有折角。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-15/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-17/)

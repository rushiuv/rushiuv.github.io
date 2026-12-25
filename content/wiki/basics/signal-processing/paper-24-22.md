{
  "title": "两个角频率决定共同周期",
  "description": "西安邮电大学 2021 · 第三题(1a) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题(1a)

已知周期信号

\[
f(t)=1-\frac12\cos(\frac\pi4t-\frac23\pi)+\frac14\sin(\frac\pi3t-\frac16\pi)
\]

（1）求该周期信号的基波周期 \(T\) 和基波角频率 \(\Omega\)。

（2）画出该周期信号的双边振幅频谱图和相位频谱图。

**本题各问**　**两个角频率决定共同周期**　·　[基频位置可以没有谱线](/wiki/basics/signal-processing/paper-24-23/)　·　[指数级数双边幅谱](/wiki/basics/signal-processing/paper-24-24/)　·　[双边相位怎样处理负幅值](/wiki/basics/signal-processing/paper-24-25/)

## 解题过程

**本问**　两个角频率决定共同周期

信号含直流一、角频率 \(\pi/4\) 的负半幅余弦和 \(\pi/3\) 的四分之一幅正弦，求基波周期。

**第 1 步**　检查每个非零频率分量能否同时回到初相。对单一角频率，重复条件为

\[
\omega T=2\pi m,\qquad m\in\mathbb Z
\]

在离散时间下，周期还必须是正整数。初相不影响这一条件。

**第 2 步**　两项周期分别为 \(2\pi/(\pi/4)=8\) 和 \(2\pi/(\pi/3)=6\) 秒。

**第 3 步**　两次谐波都非零，整体重复时须同时回到原相位。

## 作答

最小公倍数为 24 秒。直流不限制周期，初相也不改变单项周期。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-21/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-23/)

{
  "title": "本振频率偏差为何造成周期性衰落",
  "description": "中国科学院大学 2021 · 第八题第2小题 · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第八题第2小题

语音信号 \(m(t)\)，经过双边带调制后为

\[
s(t)=m(t)\cos\omega_ct
\]

（1）本地信号副本为

\[
c(t)=\cos(\omega_ct+\Delta\varphi)
\]

（\(\Delta\varphi\) 为常数），有相位偏差，对于 \(x(t)=s(t)\cdot c(t)\) 是否可以无失真解调该信号？如能，说明调制方法；若不能，说明原因。

（2）若解调信号的频率含有偏差，即

\[
c_2(t)=\cos(\omega_c+\Delta\omega)t
\]

 对信号解调有何影响，是否可以无失真解调，并说明原因？

![题图](/images/signal819/diagrams/29-33.svg)

**本题各问**　[相干解调中的固定相位误差](/wiki/basics/signal-processing/paper-29-33/)　·　**本振频率偏差为何造成周期性衰落**

## 解题过程

**本问**　本振频率偏差为何造成周期性衰落

双边带信号 \(m(t)\cos\omega_ct\) 与

\[
\cos[(\omega_c+\Delta\omega)t]
\]

 相乘后低通，能否只用固定增益无失真恢复？

**第 1 步**　先用积化和差把两载波的乘积分成和频与差频。低通只保留差频项，得到

\[
\tfrac12m(t)\cos(\Delta\omega t)
\]

若频偏非零，乘数随时间变化，甚至会在部分时刻变为零。

**第 2 步**　积化和差后，若差频基带完整通过且和频被抑制，得到

\[
m(t)\cos(\Delta\omega t)/2
\]

**第 3 步**　频偏让相差随时间累积，乘数周期性过零并反号，频域还出现左右偏移的两份基带。

## 作答

非零频偏下一般不能靠原单路低通加固定增益恢复。应先校正频率，或用正交两路保留相位后补偿旋转。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-33/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

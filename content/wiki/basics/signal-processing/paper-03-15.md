{
  "title": "二倍速播放的音调",
  "description": "北京交通大学 2017 · 第二题第6小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第6小题(2)

已知信号 \(x(t)\) 为一段音乐信号，若对其进行运算得 \(x(2t)\)，则相对于信号 \(x(t)\)，\(x(2t)\) 的长度会＿＿（变长、变短），\(x(2t)\) 的音调会＿＿（变高、变低）。

**本题各问**　[二倍速播放的时长](/wiki/basics/signal-processing/paper-03-14/)　·　**二倍速播放的音调**

## 解题过程

**本问**　二倍速播放的音调

音乐波形 \(x(t)\) 直接改为 \(x(2t)\)，音调怎样变化？

**第 1 步**　令原波形的任意一个特征时刻为 \(t_0\)，原正弦的频率为 \(f_0\)。在新波形中，这个特征点和相位分别满足

\[
2t=t_0,\qquad 2\pi f_0(2t)=2\pi(2f_0)t
\]

同一次尺度变换对持续时间和频率产生互为倒数的比例。

**第 2 步**　把一个频率为 \(f\) 的音分量代入。

**第 3 步**　得到

\[
\cos(2\pi f\cdot2t)=\cos(2\pi(2f)t).
\]

 每个谐波都以两倍速度转动，基频也加倍。

## 作答

音调升高一个八度，例如 440 Hz 变成 880 Hz。这里没有采用保音调变速算法。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-14/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-16/)

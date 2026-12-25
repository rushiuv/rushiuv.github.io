{
  "title": "同步解调的时域输出",
  "description": "西安邮电大学 2021 · 第四题(4) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第四题(4)

如图 2（a）所示系统，若输入信号

\[
f(t)=\frac{\sin t}{\pi t}
\]

\(s(t)=\cos(1000t)\)，低通滤波器的频率响应如图 2（b）所示，其相位特性 \(\varphi(\omega)=0\)。试求

（1）信号 \(f(t)\) 的频谱 \(F(j\omega)\)，画出其频谱图。

（2）信号 \(y_1(t)\) 的频谱 \(Y_1(j\omega)\)。

（3）输出信号 \(y(t)\) 的频谱 \(Y(j\omega)\)。

（4）输出信号 \(y(t)\)。

![题图](/images/signal819/diagrams/24-26.svg)

**本题各问**　[混频前的基带矩形](/wiki/basics/signal-processing/paper-24-26/)　·　[第一次混频的两份矩形](/wiki/basics/signal-processing/paper-24-27/)　·　[二次混频后的输出频谱](/wiki/basics/signal-processing/paper-24-28/)　·　**同步解调的时域输出**

## 解题过程

**本问**　同步解调的时域输出

\(f=\sin t/(\pi t)\) 连乘两次单位余弦载波 \(\cos1000t\)，再经截止一且零相位的单位低通，求时域输出。

**第 1 步**　把相干乘法产生的平方项降幂。

\[
\cos^2(\omega_ct)=\tfrac12+\tfrac12\cos(2\omega_ct)
\]

第一项使原频谱原地缩小为一半，第二项形成以两倍载频为中心的两个副本。

**第 2 步**　高频和频部分被低通清除，保留余弦平方的均值二分之一。

**第 3 步**　基带本来限于低通内，不再受到额外损失。

## 作答

\[
y(t)=\frac{\sin t}{2\pi t}.
\]

 零点极限为 \(1/(2\pi)\)。若希望完全恢复，须再乘二。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-28/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-30/)

{
  "title": "学硕卷的正负频相移合成",
  "description": "天津大学 2021 · 第七题(1) · 综合题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 综合题 · 第七题(1)

（学硕）系统结构如图 9 所示，\(H(j\omega)\) 为带通滤波器，幅频特性如图 10。输入 \(x(t)\) 是带限信号，最高频率 \(\omega_m=\pi/4\)，

\[
P(t)=\sum_{k=-\infty}^{+\infty}\delta(t-4k)
\]

（1）若带通滤波器相频特性如图 11 所示，求系统响应 \(y(t)\)。

（2）能从 \(y(t)\) 中恢复原始信号 \(x(t)\) 吗？若能，请画出恢复系统的系统框图。

![题图](/images/signal819/diagrams/21-49.svg)

**本题各问**　**学硕卷的正负频相移合成**　·　[学硕卷的同步恢复框图](/wiki/basics/signal-processing/paper-21-50/)

## 解题过程

**本问**　学硕卷的正负频相移合成

\(x\) 限带于 \(|\omega|<\pi/4\)，每四秒冲激采样。单位带通仅留 \(\pm2\pi\) 周围各半宽 \(\pi/4\) 的副本，正带相位 \(-\pi/2\)，负带相反，求输出。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　副本间隔 \(\pi/2\)，每份乘四分之一。

**第 3 步**　带通选出正负第四份，分别乘负虚单位和正虚单位。

**第 4 步**　逆变换为

\[
x(t)[-je^{j2\pi t}+je^{-j2\pi t}]/4
\]

## 作答

\[
y(t)=\tfrac12x(t)\sin(2\pi t).
\]

 反过来交换相位符号会得到整体负号。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-48/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-50/)

{
  "title": "由直流增益定比例",
  "description": "武汉理工大学 2021 · 第五题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(1)

已知某系统初始松弛，零极点图如下所示，且

\[
H(s)|_{s=0}=-1
\]

求（1）系统函数 \(H(s)\)。

（2）若激励信号为 \(e(t)=\varepsilon(t)\)，求零状态响应 \(r_{zs}(t)\)，自由响应以及强迫响应。

（3）画出 \(H(s)\) 的幅频图。

![题图](/images/signal819/diagrams/22-16.svg)

**本题各问**　**由直流增益定比例**　·　[阶跃启动的零状态响应](/wiki/basics/signal-processing/paper-22-17/)　·　[初始松弛时为何仍有自由项](/wiki/basics/signal-processing/paper-22-17b/)　·　[恒定输入对应的强迫项](/wiki/basics/signal-processing/paper-22-17c/)　·　[镜像零点让幅频曲线简化](/wiki/basics/signal-processing/paper-22-18/)

## 解题过程

**本问**　由直流增益定比例

初始松弛系统有极点负二、负一，零点正一，\(H(0)=-1\)，求系统函数。

**第 1 步**　把给定零点和极点逐个写为一次因子，剩下一个未知比例系数。

\[
H(s)=K\frac{s-1}{(s+2)(s+1)}
\]

代入直流条件得 \(-K/2=-1\)，由此固定增益。

**第 2 步**　极点写成分母的根，零点写成分子的根，剩一个未知常数。

**第 3 步**　代入零频得 \(-K/2=-1\)，故

\[
H(s)=\frac{2(s-1)}{(s+1)(s+2)}
\]

## 作答

零点在右半平面意味着非最小相位，不能直接据此判断不稳定。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-15/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-17/)

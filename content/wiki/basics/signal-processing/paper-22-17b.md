{
  "title": "初始松弛时为何仍有自由项",
  "description": "武汉理工大学 2021 · 第五题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(2)

已知某系统初始松弛，零极点图如下所示，且

\[
H(s)|_{s=0}=-1
\]

求（1）系统函数 \(H(s)\)。

（2）若激励信号为 \(e(t)=\varepsilon(t)\)，求零状态响应 \(r_{zs}(t)\)，自由响应以及强迫响应。

（3）画出 \(H(s)\) 的幅频图。

![题图](/images/signal819/diagrams/22-16.svg)

**本题各问**　[由直流增益定比例](/wiki/basics/signal-processing/paper-22-16/)　·　[阶跃启动的零状态响应](/wiki/basics/signal-processing/paper-22-17/)　·　**初始松弛时为何仍有自由项**　·　[恒定输入对应的强迫项](/wiki/basics/signal-processing/paper-22-17c/)　·　[镜像零点让幅频曲线简化](/wiki/basics/signal-processing/paper-22-18/)

## 解题过程

**本问**　初始松弛时为何仍有自由项

系统

\[
H=2(s-1)/[(s+1)(s+2)]
\]

初态为零，送入单位阶跃。求响应中的自由部分。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　自由项由系统特征根决定，分别为负一和负二。

**第 3 步**　阶跃输出变换 \(H/s\) 在这两个极点的留数分别为四与负三。

**第 4 步**

\[
r_h=(4e^{-t}-3e^{-2t})u(t)
\]

## 作答

自由项在正时间满足齐次方程并逐渐衰减。零初态排除了零输入响应，却不能阻止阶跃开启激励系统的自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-17/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-17c/)

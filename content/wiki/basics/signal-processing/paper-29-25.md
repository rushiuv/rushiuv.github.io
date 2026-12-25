{
  "title": "全响应怎样验算阶跃引起的跳变",
  "description": "中国科学院大学 2021 · 第五题第1小题(c) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题(c)

已知

\[
\frac{d^2r(t)}{dt^2}+3\frac{dr(t)}{dt}+2r(t)=\frac{de(t)}{dt}+3e(t)
\]

激励 \(e(t)=u(t)\)，起始状态为 \(r(0_-)=1\)，\(r'(0_-)=2\)。

（1）利用拉氏变换求零输入响应、零状态响应、完全响应。

（2）由零极点指出强迫响应、自由响应。

**本题各问**　[保留初值计算零输入部分](/wiki/basics/signal-processing/paper-29-23/)　·　[阶跃导数对零状态响应的作用](/wiki/basics/signal-processing/paper-29-24/)　·　**全响应怎样验算阶跃引起的跳变**　·　[强迫响应与零状态响应为何不同](/wiki/basics/signal-processing/paper-29-26/)

## 解题过程

**本问**　全响应怎样验算阶跃引起的跳变

\(r''+3r'+2r=e'+3e\)，输入单位阶跃，初值

\[
r(0^-)=1,r'(0^-)=2
\]

求完全响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　初值贡献为 \((s+5)/[(s+1)(s+2)]\)，输入贡献为 \((s+3)/[s(s+1)(s+2)]\)。

**第 3 步**　分解后对应的两个衰减模式各自合并，稳态常数保持。

## 作答

对 \(t\ge0\)，

\[
r(t)=1.5+2e^{-t}-2.5e^{-2t}
\]

起点为 1，右导数为 3。左导数为 2，差值 1 正是阶跃导数的冲激面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-24/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-26/)

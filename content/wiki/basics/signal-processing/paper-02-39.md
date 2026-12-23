{
  "title": "理想导体反射时哪些电场分量变号",
  "description": "北京航空航天大学 2021 年 · 第十一题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

导体在 \(z>0\)。按题图和横向条件把入射场修正为 \((-\sqrt3,2,1)e^{-j(x+\sqrt3 z)}\) V/m，求反射场。

<div class="solve-flow" aria-label="推导顺序"><span>保留切向波数</span><span>翻转法向波数</span><span>抵消切向电场</span><span>正交定法向</span></div>

## 原理与推导

反射保持切向波数，法向波数取反，故反射波矢为 \((1,0,-\sqrt3)\)。表面切向总电场为零，反射电场前两分量须为 \(\sqrt3,-2\)。再由波矢与电场正交，得到法向分量为 1。

## 结论与核对

\[
\mathbf E_r=(\sqrt3,-2,1)e^{-j(x-\sqrt3 z)}\ \mathrm{V/m}
\]

在界面上相加，切向分量相消而法向分量加倍，这是表面存在感应电荷的结果。（题中答案未收录，本页独立推导。）

---

[← 上一问](/wiki/basics/signal-processing/paper-02-38/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

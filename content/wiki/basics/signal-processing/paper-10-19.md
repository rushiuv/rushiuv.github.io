{
  "title": "阶跃响应有跳变时如何求导",
  "description": "国防科技大学 2021 · 第二题第4小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第4小题

某连续时间线性时不变系统，若该系统的单位阶跃响应为 \(e^{-2t}u(t)\)，则该系统的单位冲激响应 \(h(t)=\)＿＿。

## 解题过程

系统阶跃响应为 \(e^{-2t}u(t)\)，求冲激响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　阶跃的广义导数是冲激，因此对阶跃响应求导即可。

**第 3 步**　指数函数在正时间的导数给出常规项，原点从零跳到一另产生单位冲激。

**第 4 步**

\[
h(t)=\delta(t)-2e^{-2t}u(t)
\]

## 作答

两项总面积为零，符合阶跃响应最终回到零的特点。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-18/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-20/)

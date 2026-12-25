{
  "title": "冲激导数抽取斜率",
  "description": "西安邮电大学 2021 · 第一题第1小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第1小题

\[
\int_{-\infty}^\infty 2t^2\delta'(t-1)dt=
\]

＿＿。

## 解题过程

对全时间积分 \(2t^2\delta'(t-1)\)。

**第 1 步**　对系数函数单独求导。

\[
g(t)=2t^2,\qquad g'(t)=4t
\]

先求导再在 1 处取值，最后乘冲激导数抽取规则中的负号。

**第 2 步**　分部积分把导数从冲激移到多项式，符号随之变负。

**第 3 步**　边界远离支撑，边界项消失，剩余 \(-\int4t\delta(t-1)dt\)。

## 作答

结果负四。普通冲激抽取函数值，冲激的一阶导数抽取负的导数值。

---

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-02/)

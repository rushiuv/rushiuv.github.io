{
  "title": "根据收敛域分别判断因果与稳定",
  "description": "国防科技大学 2021 年 · 第三题第4小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

极点为 \(-1\pm2j,3\)，零点为 \(-3,2\)，分别判断三种收敛域的因果性及稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>左域左边</span><span>中域双边稳定</span><span>右域因果</span></div>

## 原理与推导

稳定要求虚轴处收敛。因果有理系统须取最右极点的右半平面，才能保证各模态只在非负时间出现。

\[
-1<\Re s<3
\]

中间带包含虚轴，极点三对应负时间响应，故稳定而非因果。

## 结论与核对

\(\Re s>3\) 时因果、不稳定。\(\Re s<-1\) 时非因果、不稳定。没有同时满足两项的区域。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-29/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-31/)

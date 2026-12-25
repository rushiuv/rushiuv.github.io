{
  "title": "稳定非因果的极点必须全在右半平面吗",
  "description": "海南大学 2021 · 第二题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第二题第3小题

某连续时间系统如果是非因果且稳定的，则其系统函数 \(H(s)\) 的极点都在 \(s\) 平面的右半平面。

## 解题过程

判断非因果且稳定的连续系统是否所有极点都在右半平面。

**第 1 步**　取极点位于正负一的双边系统，选收敛域

\[
-1<\operatorname{Re}s<1
\]

它包含虚轴但没有延伸到正无穷的右半平面，所以既稳定又非因果。

**第 2 步**　取双边响应 \(h(t)=e^{-|t|}\)，它在负时间不为零且绝对积分为 2。

**第 3 步**　拉普拉斯变换为 \(2/(1-s^2)\)，收敛域为 \(-1<\Re s<1\)，包含虚轴。

## 作答

断言错误。例中左右半平面各有一个极点。严格反因果且稳定的有理系统才对应全部极点在右侧的情况。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-07/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-09/)

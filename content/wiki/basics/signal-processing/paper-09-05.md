{
  "title": "阶跃激励和阶跃响应",
  "description": "广州大学 2021 · 第一题第5小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第5小题

当激励为阶跃信号时，系统的全响应就是阶跃响应。

## 解题过程

只要施加单位阶跃，全响应就一定等于阶跃响应吗？

**第 1 步**　令一阶系统满足 \(y'+y=u(t)\)，初值为 2。

\[
y(t)=1+(2-1)e^{-t},\quad t>0
\]

同样的阶跃若从零初值出发，结果是 \(1-e^{-t}\)。比较两式的差即可判定。

**第 2 步**　全响应由初始储能引发的零输入项与输入引发的零状态项组成。

**第 3 步**　阶跃响应按初始静止定义，故

\[
y=y_{zi}+h*u.
\]

 例如有初始电压的电容即使不接电源也会放电。

## 作答

错误。只有零输入项为零，阶跃激励下的全响应才等于阶跃响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-04/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-06/)

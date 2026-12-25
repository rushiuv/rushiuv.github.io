{
  "title": "因果性与初态是否为零",
  "description": "广州大学 2021 · 第一题第6小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第6小题

因果系统没有输入就没有输出，因而因果系统的零输入响应为零。

## 解题过程

因果系统是否必定没有零输入响应？

**第 1 步**　储能电容通过电阻放电，即使没有外加激励仍满足

\[
v_C(t)=V_0e^{-t/(RC)},\quad t\ge0
\]

该过程不依赖未来输入，却可以有非零输出。

**第 2 步**　因果性禁止当前输出依赖未来输入，却允许利用已存状态。

**第 3 步**　以 \(y'+y=0\) 且 \(y(0)=1\) 为例，无外部输入仍有

\[
y(t)=e^{-t},\quad t\ge0.
\]

## 作答

错误。去掉外激励不会瞬间消除历史储能，因果系统也可产生非零自由衰减。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-05/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-07/)

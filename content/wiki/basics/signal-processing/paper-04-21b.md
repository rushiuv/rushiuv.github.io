{
  "title": "无限长冲激响应能否稳定",
  "description": "北京邮电大学 2021 · 第五题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题

某离散时间系统的单位样值响应为 \(h(n)=0.8^nu(n)\)。

（1）画出 \(h(n)\) 的图形，并判断系统的稳定性和因果性。

（2）求该系统的系统函数，并画出系统的零极点图。

**本题各问**　[如何画右边衰减指数序列](/wiki/basics/signal-processing/paper-04-21/)　·　**无限长冲激响应能否稳定**　·　[阶跃因子如何决定离散系统的因果性](/wiki/basics/signal-processing/paper-04-21c/)　·　[衰减指数序列的系统函数](/wiki/basics/signal-processing/paper-04-22/)　·　[在复平面标出零点和极点](/wiki/basics/signal-processing/paper-04-22b/)

## 解题过程

**本问**　无限长冲激响应能否稳定

离散 LTI 系统 \(h[n]=0.8^nu[n]\)，判断 BIBO 稳定性。

**第 1 步**　判定有界输入有界输出稳定性时，连续系统检查冲激响应绝对可积，离散系统检查绝对可和。

\[
\int_{-\infty}^{\infty}|h(t)|dt<\infty,\qquad \sum_n|h[n]|<\infty
\]

在变换域中分别对应虚轴、单位圆落在收敛域内。仅有极点位置时还要确认支撑方向。

**第 2 步**　若输入始终满足 \(|x[n]|\le M\)，卷积每项取绝对值后相加即可得统一上界。

**第 3 步**

\[
\sum_n|h[n]|=\sum_{n=0}^{\infty}0.8^n=\frac1{1-0.8}=5
\]

![无限长冲激响应能否稳定](/images/signal819/papers/paper-04-21b.svg)

## 作答

系统稳定，输出绝对值始终不超过 \(5M\)。决定稳定性的是所有样点绝对值能否加成有限数，响应长度可以无限。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-21/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-21c/)

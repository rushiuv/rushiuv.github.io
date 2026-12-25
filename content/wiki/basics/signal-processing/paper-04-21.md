{
  "title": "如何画右边衰减指数序列",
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

**本题各问**　**如何画右边衰减指数序列**　·　[无限长冲激响应能否稳定](/wiki/basics/signal-processing/paper-04-21b/)　·　[阶跃因子如何决定离散系统的因果性](/wiki/basics/signal-processing/paper-04-21c/)　·　[衰减指数序列的系统函数](/wiki/basics/signal-processing/paper-04-22/)　·　[在复平面标出零点和极点](/wiki/basics/signal-processing/paper-04-22b/)

## 解题过程

**本问**　如何画右边衰减指数序列

已知离散系统的单位样值响应为 \(h[n]=0.8^nu[n]\)，画出样点。

**第 1 步**　由因果阶跃确定零拍以前全为零，从零拍起依次是 1、0.8、0.64、0.512。把这四项写成变换的一部分。

\[
H(z)=1+0.8z^{-1}+0.64z^{-2}+\cdots
\]

相邻两项之比恒为 \(0.8/z\)。

**第 2 步**　先用阶跃确定取值范围。

**第 3 步**　负下标全部取零，零号从一开始，每向右走一拍，把前一个数乘零点八。

**第 4 步**

\[
h[0:4]=(1,0.8,0.64,0.512,0.4096)
\]

![如何画右边衰减指数序列](/images/signal819/papers/paper-04-21.svg)

## 作答

在每个非负整数上画独立竖线，顶端标实点。序列逐渐贴近零轴，整数点之间无需连线。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-20/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-21b/)

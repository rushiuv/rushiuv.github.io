{
  "title": "几何分母如何把波形重复起来",
  "description": "重庆邮电大学 2021 · 第13题(2) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第13题(2)

设 \(F(s)\) 和 \(Y(s)\) 分别是信号 \(f(t)\) 和 \(y(t)\) 的单边拉普拉斯变换，

\[
F(s)=\frac1s(1-2e^{-s}+e^{-2s})
\]

\[
Y(s)=\frac{F(s)}{1-e^{-2s}}
\]

分别画出 \(f(t)\) 和 \(y(t)\) 的时域波形图。

**本题各问**　[从三个延迟阶跃画输入](/wiki/basics/signal-processing/paper-32-16/)　·　**几何分母如何把波形重复起来**

## 解题过程

**本问**　几何分母如何把波形重复起来

\(f\) 在前一秒为 1，第二秒为负 1，其他时刻为零。给定

\[
Y(s)=F(s)/(1-e^{-2s})
\]

画单边逆变换。

**第 1 步**　将分子中的三个系数看成单位阶跃的跳变量。零秒从 0 升至 1，一秒下降 2 变为负一，两秒再升 1 归零。后一问的分母若按等比级数展开，每项都再延迟两秒。

**第 2 步**　在右半平面分母的倒数可展开为延迟两秒的无穷级数。

**第 3 步**　每一项把同一段宽两秒的波形向后接一份。

**第 4 步**

\[
y(t)=\sum_{m=0}^\infty f(t-2m)
\]

这些副本恰好首尾相接，持续交替。

![几何分母如何把波形重复起来](/images/signal819/papers/paper-32-17.svg)

## 作答

非负时间为周期 2 秒的方波，负时间按因果延拓为零。相邻两秒平均值为零，但整条因果信号并非双边周期信号。

---

[← 上一问](/wiki/basics/signal-processing/paper-32-16/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-18/)

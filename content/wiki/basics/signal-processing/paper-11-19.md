{
  "title": "两个负极点产生交替衰减",
  "description": "海南大学 2021 · 第五题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第2小题

已知某因果系统的系统函数

\[
H(z)=\frac{z}{(z+\frac12)(z+\frac13)}
\]

（1）画出该系统的直接型结构信号流图。（2）求此系统的单位抽样响应。（3）定性画出该系统的幅频特性曲线。

**本题各问**　[负实极点的直接型反馈结构](/wiki/basics/signal-processing/paper-11-18/)　·　**两个负极点产生交替衰减**　·　[用单位圆距离勾画高频增强曲线](/wiki/basics/signal-processing/paper-11-20/)

## 解题过程

**本问**　两个负极点产生交替衰减

求因果系统

\[
H(z)=z/[(z+1/2)(z+1/3)]
\]

 的单位样值响应。

**第 1 步**　把两个一阶模态的系数设为相反数以消去最高次项。

\[
H(z)=6\left(\frac z{z+1/3}-\frac z{z+1/2}\right)
\]

代入无穷远处检查，两项常数抵消，因此零拍为零。

**第 2 步**　将分式写成

\[
6[z/(z+1/3)-z/(z+1/2)]
\]

**第 3 步**　两项都在最外极点以外展开，对应两个向右的实几何序列。

## 作答

\[
h[n]=6[(-1/3)^n-(-1/2)^n]u[n]
\]

首拍相消，下一拍为 1。收敛域 \(|z|>1/2\) 包含单位圆。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-18/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-20/)

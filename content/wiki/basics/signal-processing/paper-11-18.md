{
  "title": "负实极点的直接型反馈结构",
  "description": "海南大学 2021 · 第五题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题

已知某因果系统的系统函数

\[
H(z)=\frac{z}{(z+\frac12)(z+\frac13)}
\]

（1）画出该系统的直接型结构信号流图。（2）求此系统的单位抽样响应。（3）定性画出该系统的幅频特性曲线。

**本题各问**　**负实极点的直接型反馈结构**　·　[两个负极点产生交替衰减](/wiki/basics/signal-processing/paper-11-19/)　·　[用单位圆距离勾画高频增强曲线](/wiki/basics/signal-processing/paper-11-20/)

## 解题过程

**本问**　负实极点的直接型反馈结构

因果系统

\[
H(z)=z/[(z+1/2)(z+1/3)]
\]

画直接型信号流图。

**第 1 步**　分子分母同除 \(z^2\)，分子只剩一次延迟，分母中两项系数分别是 \(1/2+1/3=5/6\) 和 \(1/6\)。将反馈项移至右边时两项都要取负。

**第 2 步**　分子分母同除 \(z^2\)，分子为一拍延迟，分母为 \(1+5z^{-1}/6+z^{-2}/6\)。

**第 3 步**　入口将输入和两条负反馈相加，接两级串联延时。

**第 4 步**

\[
w[n]=x[n]-5w[n-1]/6-w[n-2]/6
\]

![负实极点的直接型反馈结构](/images/signal819/papers/paper-11-18.svg)

## 作答

输出从第一级延时读出 \(y[n]=w[n-1]\)。两个反馈系数均取负，第二级只参与反馈。

---

[← 上一问](/wiki/basics/signal-processing/paper-11-17/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-19/)

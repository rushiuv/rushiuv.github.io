{
  "title": "把反折后的波形写成阶跃组合",
  "description": "中南大学 2021 · 第一题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题(3)

\(\varepsilon(t)\) 表示单位阶跃信号，\(\delta(t)\) 表示单位冲激信号。

\[
\begin{aligned}&f(t)=2\delta(t+1)+2\varepsilon(t)\\&\quad -(t-2)\varepsilon(t-2)+(t-4)\varepsilon(t-4)\end{aligned}
\]

（1）画出 \(f(t)\) 的图像。

（2）画出 \(f(-1-2t)\) 的图像。

（3）写出 \(f(-1-2t)\) 的表达式。

**本题各问**　[两条斜坡如何构成下降沿](/wiki/basics/signal-processing/paper-31-01/)　·　[反向压缩后的斜坡与冲激](/wiki/basics/signal-processing/paper-31-02/)　·　**把反折后的波形写成阶跃组合**

## 解题过程

**本问**　把反折后的波形写成阶跃组合

原信号在负一秒有二倍冲激，零至二秒高二，二至四秒降至零。写 \(f(-1-2t)\) 的表达式。

**第 1 步**　两个斜坡在时刻 2 和 4 依次开启。零到二秒只有常数项，二到四秒线性项使高度从 2 降至零，四秒以后两个斜率抵消。负一秒的冲激独立于这些普通函数段，须另标箭头及面积。

**第 2 步**　原斜线 \(4-a\) 代入 \(a=-1-2t\) 得 \(5+2t\)。

**第 3 步**　令

\[
W_{a,b}=u(t-a)-u(t-b)
\]

 截取相应时间窗。

**第 4 步**　原冲激 \(2\delta(-2t)\) 化为 \(\delta(t)\)。

**第 5 步**

\[
\begin{aligned}&f(-1-2t)=(5+2t)W_{-2.5,-1.5}\\&\quad +2W_{-1.5,-0.5}+\delta(t)\end{aligned}
\]

## 作答

总面积三加一等于原面积八的一半，验证规则部分和冲激都按同一横轴比例变化。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-02/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-04/)

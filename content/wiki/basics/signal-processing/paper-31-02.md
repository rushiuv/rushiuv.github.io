{
  "title": "反向压缩后的斜坡与冲激",
  "description": "中南大学 2021 · 第一题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第一题(2)

\(\varepsilon(t)\) 表示单位阶跃信号，\(\delta(t)\) 表示单位冲激信号。

\[
\begin{aligned}&f(t)=2\delta(t+1)+2\varepsilon(t)\\&\quad -(t-2)\varepsilon(t-2)+(t-4)\varepsilon(t-4)\end{aligned}
\]

（1）画出 \(f(t)\) 的图像。

（2）画出 \(f(-1-2t)\) 的图像。

（3）写出 \(f(-1-2t)\) 的表达式。

**本题各问**　[两条斜坡如何构成下降沿](/wiki/basics/signal-processing/paper-31-01/)　·　**反向压缩后的斜坡与冲激**　·　[把反折后的波形写成阶跃组合](/wiki/basics/signal-processing/paper-31-03/)

## 解题过程

**本问**　反向压缩后的斜坡与冲激

\(f\) 在负一秒有权重二的冲激，零至二秒高二，二至四秒降至零，其他为零。画 \(f(-1-2t)\)。

**第 1 步**　两个斜坡在时刻 2 和 4 依次开启。零到二秒只有常数项，二到四秒线性项使高度从 2 降至零，四秒以后两个斜率抵消。负一秒的冲激独立于这些普通函数段，须另标箭头及面积。

**第 2 步**　旧时刻 \(a\) 对应新位置 \(-(1+a)/2\)。

**第 3 步**　四、二、零秒分别映到负二点五、负一点五、负零点五。

**第 4 步**　冲激落在零秒，权重因横轴压缩变为一。

![反向压缩后的斜坡与冲激](/images/signal819/papers/paper-31-02.svg)

## 作答

从 \((-2.5,0)\) 升到 \((-1.5,2)\)，水平到 \((-0.5,2)\) 再跳回零。原点另画权重一的冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-31-01/)　[全卷目录](/wiki/basics/signal-processing/paper-31/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-31-03/)

{
  "title": "用零极点与终值确定系统增益",
  "description": "陆军工程大学 2021 · 第四题第7小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第7小题(1)

某二阶因果线性时不变离散系统，其系统函数的零极点分布如图 12 所示，已知 \(h(\infty)=3\)。

（1）写出系统函数 \(H(z)\) 的表达式。（2）写出该系统的差分方程。（3）求激励 \(x(n)=2(-0.5)^nu(n)\) 通过该系统所产生的零状态响应 \(y_{zs}(n)\)。

![题图](/images/signal819/diagrams/15-40.svg)

**本题各问**　**用零极点与终值确定系统增益**　·　[由严格真分式读取输入滞后](/wiki/basics/signal-processing/paper-15-41/)　·　[输入极点与系统零点相消](/wiki/basics/signal-processing/paper-15-42/)

## 解题过程

**本问**　用零极点与终值确定系统增益

二阶因果离散系统有零点负二分之一，极点二分之一和一，且 \(h[\infty]=3\)。求 \(H\)。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　按图无其他有限零点，设

\[
H=K(z+1/2)/[(z-1)(z-1/2)]
\]

**第 3 步**　用终值定理乘 \(1-z^{-1}\) 消掉单位根，在一处取极限得 \(3K=3\)。

## 作答

\[
H=\frac{z+1/2}{(z-1)(z-1/2)}.
\]

 因果域 \(|z|>1\)，其余极点严格在单位圆内，终值检验可用。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-39/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-41/)

{
  "title": "因果性指定两个右边指数",
  "description": "陆军工程大学 2021 · 第三题第3小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(2)

（1）求序列

\[
x(n)=2^{n-1}u(-n-1)+(\frac12)^nu(n-1)
\]

 的双边 \(z\) 变换 \(X(z)\)，并注明收敛域。

（2）已知因果序列 \(x(n)\) 的 \(z\) 变换

\[
X(z)=\frac{2z^2}{2z^2-7z+3}
\]

求对应的时域序列 \(x(n)\)。

**本题各问**　[从负一拍和正一拍分别求和](/wiki/basics/signal-processing/paper-15-20/)　·　**因果性指定两个右边指数**

## 解题过程

**本问**　因果性指定两个右边指数

已知因果 \(X=2z^2/(2z^2-7z+3)\)，求序列。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　约去系数二后分母为 \((z-3)(z-1/2)\)。

**第 3 步**　按 \(z/(z-a)\) 分解，两权重和为一，交叉项为零，解得 \(6/5,-1/5\)。

**第 4 步**　因果收敛域为 \(|z|>3\)。

## 作答

\[
x[n]=(\tfrac65 3^n-\tfrac15(1/2)^n)u[n].
\]

 首值一，下一拍为 \(7/2\)。增长模态不影响因果性。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-20/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-22/)

{
  "title": "两拍纯延迟的因果性",
  "description": "清华大学 2022 · 第一题第14小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第14小题(1)

判断系统 \(y(n)=x(n-2)\) 的因果性、移位性、线性，＿＿。

**本题各问**　**两拍纯延迟的因果性**　·　[固定延迟与输入平移能否交换](/wiki/basics/signal-processing/paper-18-15/)　·　[固定延迟的叠加原理](/wiki/basics/signal-processing/paper-18-16/)

## 解题过程

**本问**　两拍纯延迟的因果性

判断 \(y[n]=x[n-2]\) 是否因果。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　当前输出只读取前两拍的输入。

**第 3 步**　任意两个输入若到当前为止一致，前两拍当然也一致。

**第 4 步**　等价地冲激响应 \(\delta[n-2]\) 在负拍全为零。

## 作答

因果，且严格因果。若把减二改成加二，则会引用未来值。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-13/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-15/)

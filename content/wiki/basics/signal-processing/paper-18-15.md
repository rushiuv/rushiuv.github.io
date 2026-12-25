{
  "title": "固定延迟与输入平移能否交换",
  "description": "清华大学 2022 · 第一题第14小题(2) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第14小题(2)

判断系统 \(y(n)=x(n-2)\) 的因果性、移位性、线性，＿＿。

**本题各问**　[两拍纯延迟的因果性](/wiki/basics/signal-processing/paper-18-14/)　·　**固定延迟与输入平移能否交换**　·　[固定延迟的叠加原理](/wiki/basics/signal-processing/paper-18-16/)

## 解题过程

**本问**　固定延迟与输入平移能否交换

检验 \(y[n]=x[n-2]\) 的移不变性。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　输入先移 \(m\) 拍，输出为 \(x[n-2-m]\)。

**第 3 步**　原输出再移 \(m\) 拍得 \(x[n-m-2]\)。

**第 4 步**　两者对任意整数 \(m\) 都相同。

## 作答

移不变。固定延迟与下标本身无关，所以改变时间原点不影响作用。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-14/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-16/)

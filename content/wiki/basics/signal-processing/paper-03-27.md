{
  "title": "翻转压缩时冲激面积如何改变",
  "description": "北京交通大学 2017 · 第三题第3小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第3小题(3)

已知信号 \(x(t)\) 的波形如图 1 所示。

（1）利用冲激信号 \(\delta(t)\)、阶跃信号 \(u(t)\) 和斜坡信号 \(r(t)\) 表示 \(x(t)\)。注 \(r(t)=tu(t)\)。

（2）计算 \(x(t)\) 的导数 \(x'(t)\)，并画出其波形。

（3）画出 \(x(-2t-1)\) 的波形。

![题图](/images/signal819/diagrams/03-25.svg)

**本题各问**　[用斜坡记录斜率变化](/wiki/basics/signal-processing/paper-03-25/)　·　[分段直线求导后的特殊点](/wiki/basics/signal-processing/paper-03-26/)　·　**翻转压缩时冲激面积如何改变**

## 解题过程

**本问**　翻转压缩时冲激面积如何改变

原波形在 \((-1,1)\) 为 \(-t\)，在 \((1,3)\) 为负一，其余为零，另在 2 处有单位冲激。画 \(x(-2t-1)\)。

**第 1 步**　若新波形写成 \(x(at+b)\)，原波形在 \(t_i\) 的拐点应移到

\[
t_i'=\frac{t_i-b}{a}
\]

当 \(a<0\) 时左右次序颠倒。普通函数高度不因横轴伸缩而改变，冲激面积则需按绝对尺度换算。

**第 2 步**　把原横坐标 \(v\) 换成 \(t=-(v+1)/2\)。

**第 3 步**　原来的 \(3,1,-1\) 依次落到 \(-2,-1,0\)。

**第 4 步**　先从 \(-2\) 到 \(-1\) 画负一平台，再从 \((-1,-1)\) 沿 \(2t+1\) 到 \((0,1)\)，随后回零。

![翻转压缩时冲激面积如何改变](/images/signal819/papers/paper-03-27.svg)

## 作答

另加

\[
\delta(-2t-3)=\tfrac12\delta(t+3/2).
\]

 横轴反向不会使冲激变负，压缩才使面积减半。

---

[← 上一问](/wiki/basics/signal-processing/paper-03-26/)　[全卷目录](/wiki/basics/signal-processing/paper-03/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-03-28/)

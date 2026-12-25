{
  "title": "在复平面标出零点和极点",
  "description": "北京邮电大学 2021 · 第五题第2小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第2小题

某离散时间系统的单位样值响应为 \(h(n)=0.8^nu(n)\)。

（1）画出 \(h(n)\) 的图形，并判断系统的稳定性和因果性。

（2）求该系统的系统函数，并画出系统的零极点图。

**本题各问**　[如何画右边衰减指数序列](/wiki/basics/signal-processing/paper-04-21/)　·　[无限长冲激响应能否稳定](/wiki/basics/signal-processing/paper-04-21b/)　·　[阶跃因子如何决定离散系统的因果性](/wiki/basics/signal-processing/paper-04-21c/)　·　[衰减指数序列的系统函数](/wiki/basics/signal-processing/paper-04-22/)　·　**在复平面标出零点和极点**

## 解题过程

**本问**　在复平面标出零点和极点

已知离散系统 \(h[n]=0.8^nu[n]\)，画系统函数的零极点图。

**第 1 步**　先把有理式分子分母的公因子约掉。分子的根给出零点，分母的根给出极点。若写成延迟多项式，需先同乘同次幂并检查原点有无新增因子。复根在实系数多项式中成共轭对。

**第 2 步**　将右边等比序列的变换 \(1/(1-0.8z^{-1})\) 的分子分母同时乘 \(z\)。

**第 3 步**　分子为零时是零点，分母为零且未约去时是极点。

**第 4 步**

\[
H(z)=\frac z{z-0.8}
\]

![在复平面标出零点和极点](/images/signal819/papers/paper-04-22b.svg)

## 作答

原点画空圈，正实轴零点八处画叉。以原点为心、半径零点八的圆外是收敛域。原点虽在域外，仍是该有理函数的零点。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-22/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-23/)

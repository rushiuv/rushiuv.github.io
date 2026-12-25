{
  "title": "阶跃因子如何决定离散系统的因果性",
  "description": "北京邮电大学 2021 · 第五题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第1小题

某离散时间系统的单位样值响应为 \(h(n)=0.8^nu(n)\)。

（1）画出 \(h(n)\) 的图形，并判断系统的稳定性和因果性。

（2）求该系统的系统函数，并画出系统的零极点图。

**本题各问**　[如何画右边衰减指数序列](/wiki/basics/signal-processing/paper-04-21/)　·　[无限长冲激响应能否稳定](/wiki/basics/signal-processing/paper-04-21b/)　·　**阶跃因子如何决定离散系统的因果性**　·　[衰减指数序列的系统函数](/wiki/basics/signal-processing/paper-04-22/)　·　[在复平面标出零点和极点](/wiki/basics/signal-processing/paper-04-22b/)

## 解题过程

**本问**　阶跃因子如何决定离散系统的因果性

离散 LTI 系统 \(h[n]=0.8^nu[n]\)，判断是否因果。

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　卷积中负下标 \(k\) 会使 \(x[n-k]\) 指向未来。

**第 3 步**　此处 \(u[k]\) 使所有负下标的核都为零，因而

\[
y[n]=\sum_{k=0}^\infty0.8^kx[n-k]
\]

![阶跃因子如何决定离散系统的因果性](/images/signal819/papers/paper-04-21c.svg)

## 作答

是因果系统。首项用当前输入，后续依次读取过去的样值。指数尾巴虽长，也不要求任何未来输入。

---

[← 上一问](/wiki/basics/signal-processing/paper-04-21b/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-22/)

{
  "title": "把积分核改写成卷积",
  "description": "国防科技大学 2021 · 第三题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(1)

试分别求出下列各式所描述的系统的单位冲激响应 \(h(t)\)，其中 \(x(t)\) 代表输入信号，\(y(t)\) 代表输出信号。

（1）

\[
y(t)=e^{-3t}\int_{-\infty}^t x(\tau)e^{3\tau}d\tau
\]

（2）\(y(t)=x(t-6)\)。

**本题各问**　**把积分核改写成卷积**　·　[延时器如何响应冲激](/wiki/basics/signal-processing/paper-10-26/)

## 解题过程

**本问**　把积分核改写成卷积

\[
y(t)=e^{-3t}\int_{-\infty}^tx(\tau)e^{3\tau}d\tau
\]

求冲激响应。

**第 1 步**　两种输入输出关系都可用同一个办法识别：把输入换成位于零点的单位冲激。对积分系统，积分上限决定阶跃是否开启。对纯延迟系统，单位冲激连同作用时刻整体后移，面积保持不变。

**第 2 步**　将外部因子移入积分，两个指数合成 \(e^{-3(t-\tau)}\)。

**第 3 步**　积分上限等价于窗口 \(u(t-\tau)\)，于是积分核只依赖时间差。

**第 4 步**

\[
h(t)=e^{-3t}u(t)
\]

## 作答

也可令输入为冲激，上限跨过原点才得到贡献，验证阶跃不可漏。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-24/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-26/)

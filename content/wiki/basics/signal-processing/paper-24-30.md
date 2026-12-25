{
  "title": "为二阶系统安排积分器",
  "description": "西安邮电大学 2021 · 第五题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(1)

某连续时间系统的系统函数

\[
H(s)=\frac{2s+1}{s^2+3s+2}
\]

（1）画出该系统的信号流图。

（2）求该系统的单位冲激响应 \(h(t)\)。

（3）求该系统的阶跃响应 \(g(t)\)。

（4）当输入

\[
f(t)=2e^{-3t}\varepsilon(t)
\]

 时，求该系统的零状态响应 \(y_{zs}(t)\)。

（5）判断该系统的稳定性，并写出该系统的微分方程。

**本题各问**　**为二阶系统安排积分器**　·　[从两个极点求冲激响应](/wiki/basics/signal-processing/paper-24-31/)　·　[阶跃响应的终值校验](/wiki/basics/signal-processing/paper-24-32/)　·　[衰减输入引入第三个极点](/wiki/basics/signal-processing/paper-24-33/)　·　[连续系统的稳定性检验](/wiki/basics/signal-processing/paper-24-34/)　·　[从传递函数写微分模型](/wiki/basics/signal-processing/paper-24-35/)

## 解题过程

**本问**　为二阶系统安排积分器

为 \(H=(2s+1)/(s^2+3s+2)\) 画信号流图。

**第 1 步**　取 \(V=F/(s^2+3s+2)\)，则 \(Y=(2s+1)V\)。将分母移到等式左边，再按导数阶次排列，得到 \(v''=f-3v'-2v\)。两个积分器分别输出一阶导数和原函数。

**第 2 步**　令求和点输出 \(v=f-3p-2q\)，经两次积分得

\[
p'=v,q'=p
\]

**第 3 步**　此时 \(Q/F=1/(s^2+3s+2)\)。

**第 4 步**　分子取两倍第一积分器加第二积分器。

![为二阶系统安排积分器](/images/signal819/papers/paper-24-30.svg)

## 作答

\[
y=2p+q.
\]

 反馈来自 \(p,q\)，权重为负三和负二，第一积分器的前馈系数二不能省略。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-29/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-31/)

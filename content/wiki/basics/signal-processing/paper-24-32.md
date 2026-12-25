{
  "title": "阶跃响应的终值校验",
  "description": "西安邮电大学 2021 · 第五题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(3)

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

**本题各问**　[为二阶系统安排积分器](/wiki/basics/signal-processing/paper-24-30/)　·　[从两个极点求冲激响应](/wiki/basics/signal-processing/paper-24-31/)　·　**阶跃响应的终值校验**　·　[衰减输入引入第三个极点](/wiki/basics/signal-processing/paper-24-33/)　·　[连续系统的稳定性检验](/wiki/basics/signal-processing/paper-24-34/)　·　[从传递函数写微分模型](/wiki/basics/signal-processing/paper-24-35/)

## 解题过程

**本问**　阶跃响应的终值校验

因果

\[
H=(2s+1)/[(s+1)(s+2)]
\]

求阶跃响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　冲激响应为 \(3e^{-2t}-e^{-t}\)。

**第 3 步**　从零积分至当前得到

\[
3(1-e^{-2t})/2-(1-e^{-t})
\]

## 作答

\[
g=(1/2+e^{-t}-3e^{-2t}/2)u(t).
\]

 汇编系数无法满足稳态增益 \(H(0)=1/2\)，此式起值零且求导回到冲激响应。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-31/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-33/)

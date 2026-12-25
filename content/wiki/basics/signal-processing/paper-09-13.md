{
  "title": "阶跃响应求导不能漏跳变",
  "description": "广州大学 2021 · 第二题第2小题 · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题

一起始储能为零的系统，当输入为 \(u(t)\) 时，系统响应为 \(e^{-3t}u(t)\)，则当输入为 \(\delta(t)\) 时，系统的响应为＿＿。

## 解题过程

初始静止 LTI 系统的阶跃响应为 \(e^{-3t}u(t)\)，求冲激响应。

**第 1 步**　对同一零状态 LTI 系统，输入从单位冲激变为阶跃，输出也作一次积分。再从阶跃变为斜坡，则再积分一次。

\[
s(t)=\int_{-\infty}^t h(v)dv,\qquad h(t)=s'(t)
\]

若阶跃响应有跳变，求导时还要加上相应面积的冲激。

**第 2 步**　因 \(\delta=u'\)，冲激响应就是阶跃响应的广义导数。

**第 3 步**　指数项求导得到负的衰减函数，启动时从零跃至一还产生单位冲激。

**第 4 步**

\[
h=\delta(t)-3e^{-3t}u(t).
\]

## 作答

将其积分恰好复原原响应。汇编把拉氏域的常数一还原成阶跃，应为冲激。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-12/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-14/)

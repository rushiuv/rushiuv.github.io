{
  "title": "等阶传递函数的直接通路",
  "description": "东北大学 2020 · 第四题第1小题(1) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第1小题(1)

已知 LTI 系统函数

\[
H(s)=\frac{s^2+s}{s^2+2s+5}
\]

且初始状态 \(y(0^-)=0\)，\(y'(0^-)=-2\)。试求下列各问。

（1）系统冲激响应 \(h(t)\)。

（2）当激励为 \(x(t)=\delta(t)\) 时，求零输入响应和全响应。

**本题各问**　**等阶传递函数的直接通路**　·　[初速度激发的衰减振荡](/wiki/basics/signal-processing/paper-06-21/)　·　[带初态的冲激全响应](/wiki/basics/signal-processing/paper-06-22/)

## 解题过程

**本问**　等阶传递函数的直接通路

取因果

\[
H(s)=(s^2+s)/(s^2+2s+5)
\]

求冲激响应。

**第 1 步**　分子分母同次，先做长除。

\[
H(s)=1-\frac{s+5}{(s+1)^2+4}
\]

常数 1 产生单位冲激，剩余分子写成 \((s+1)+4\)，即可分别匹配衰减余弦与衰减正弦。

**第 2 步**　分子分母同阶，先长除得到一，再配平方。

**第 3 步**

\[
H=1-\frac{s+1}{(s+1)^2+4}-\frac4{(s+1)^2+4}.
\]

 常数一反变换为单位冲激，其余为指数包络的正弦和余弦。

## 作答

\[
h=\delta(t)-e^{-t}(\cos2t+2\sin2t)u(t).
\]

 高频极限为一，不能漏掉直接通路。冲激响应按初态清零定义。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-19/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-21/)

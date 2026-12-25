{
  "title": "带初态的冲激全响应",
  "description": "东北大学 2020 · 第四题第1小题(2b) · 应用题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 应用题 · 第四题第1小题(2b)

已知 LTI 系统函数

\[
H(s)=\frac{s^2+s}{s^2+2s+5}
\]

且初始状态 \(y(0^-)=0\)，\(y'(0^-)=-2\)。试求下列各问。

（1）系统冲激响应 \(h(t)\)。

（2）当激励为 \(x(t)=\delta(t)\) 时，求零输入响应和全响应。

**本题各问**　[等阶传递函数的直接通路](/wiki/basics/signal-processing/paper-06-20/)　·　[初速度激发的衰减振荡](/wiki/basics/signal-processing/paper-06-21/)　·　**带初态的冲激全响应**

## 解题过程

**本问**　带初态的冲激全响应

因果系统 \(H=(s^2+s)/(s^2+2s+5)\)，有

\[
y(0^-)=0,y'(0^-)=-2
\]

输入单位冲激，求全响应。

**第 1 步**　分子分母同次，先做长除。

\[
H(s)=1-\frac{s+5}{(s+1)^2+4}
\]

常数 1 产生单位冲激，剩余分子写成 \((s+1)+4\)，即可分别匹配衰减余弦与衰减正弦。

**第 2 步**　保留初态但去掉输入时，齐次响应为 \(-e^{-t}\sin2t\)。

**第 3 步**　初态清零时，冲激激励直接产生 \(h\)。

**第 4 步**　将传递函数拆成 \(1-(s+5)/[(s+1)^2+4]\)，对应直达冲激与负的衰减振荡。

## 作答

\[
y=\delta(t)-e^{-t}(\cos2t+3\sin2t)u(t).
\]

 只有正弦系数被初态改变。给定的是零时刻左侧状态，不能强令冲激过后状态连续。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-21/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-23/)

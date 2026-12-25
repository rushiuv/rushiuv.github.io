{
  "title": "发散频谱怎样理解逆变换",
  "description": "东北大学 2020 · 第三题第2小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第三题第2小题(1)

（1）计算函数 \(F(\omega)=1/\omega^2\) 对应的傅里叶逆变换。

（2）计算函数

\[
F(\omega)=6\pi\delta(\omega)+\frac{5j\omega}{(j\omega+3)(j\omega+5)}
\]

 对应的傅里叶逆变换。

**本题各问**　**发散频谱怎样理解逆变换**　·　[直流冲激加两个衰减极点](/wiki/basics/signal-processing/paper-06-16/)

## 解题过程

**本问**　发散频谱怎样理解逆变换

求 \(1/\omega^2\) 的傅里叶逆变换。

**第 1 步**　采用角频率表示时，连续傅里叶逆变换为

\[
x(t)=\frac1{2\pi}\int_{-\infty}^{\infty}X(j\omega)e^{j\omega t}d\omega
\]

分段谱按非零区间分别积分，冲激谱线则按面积直接抽取对应复指数。

**第 2 步**　原点附近积分发散，需要明确采用有限部广义函数约定。

**第 3 步**　频域乘 \(-\omega^2\) 后为负一，故时域满足 \(f''=-\delta(t)\)。

**第 4 步**　原点两侧均为直线，斜率在原点下降一，偶对称要求左斜率正一半、右斜率负一半。

## 作答

标准有限部下

\[
f(t)=-|t|/2.
\]

 验算两次导数即可。仅用微分方程还允许加一次多项式，频域约定排除了对应的原点冲激及其导数。

---

[← 上一问](/wiki/basics/signal-processing/paper-06-14/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-16/)

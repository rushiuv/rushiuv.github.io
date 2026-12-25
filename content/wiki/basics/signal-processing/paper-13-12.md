{
  "title": "构造周期实偶谱的时域信号",
  "description": "华南理工大学 2021 · 第五题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题(3)

（1）已知信号

\[
x(n)=\begin{cases}1,&|n|\le2\\0,&|n|>2\end{cases}
\]

在 \(x(n)\) 每两个点之间插入一个零点得到 \(x_2(n)\)，求 \(x_2(n-1)\) 的傅里叶变换。

（2）已知周期函数 \(x(t)\)，\(y(t)=x(-2t)\)，求 \(y(t)\) 的傅里叶级数系数 \(b_k\) 与 \(x(t)\) 的傅里叶级数系数 \(a_k\) 之间的关系。

（3）画出一个满足下列条件的 \(x(t)\) 的波形。① \(X(j\omega)\) 是周期的。②

\[
\int_{-\infty}^{\infty}X(j\omega)d\omega=0
\]

③

\[
\operatorname{Im}\{X(j\omega)\}=0
\]

④

\[
X(j\omega)=X^*(-j\omega)
\]

**本题各问**　[插零与右移的离散频谱](/wiki/basics/signal-processing/paper-13-10/)　·　[周期缩短后系数是否减半](/wiki/basics/signal-processing/paper-13-11/)　·　**构造周期实偶谱的时域信号**

## 解题过程

**本问**　构造周期实偶谱的时域信号

构造一个 \(X\) 周期、虚部为零、共轭对称且全轴积分为零的信号。

**第 1 步**　若希望频谱为周期实偶函数且一周期平均值为零，可先试 \(X(\omega)=\cos\omega\)。其原信号是位于正负一的两个半权冲激。须区分“一周期积分为零”和“全轴普通积分存在且为零”，后者对非零周期谱一般不能成立。

**第 2 步**　实且共轭对称意味着实偶谱。

**第 3 步**　选 \(X=2\cos\omega\)，它每周期平均为零。

**第 4 步**　把余弦拆成两个复指数，逆变换得

\[
x(t)=\delta(t+1)+\delta(t-1)
\]

![解答图](/images/signal819/diagrams/ans-13-12.svg)

## 作答

在正负一各画单位冲激，原点没有冲激。题中全轴积分需按广义或正则化意义理解，普通积分截到 \(\pm R\) 得 \(4\sin R\)，没有极限。若要求通常意义下积分收敛，取零信号。

---

[← 上一问](/wiki/basics/signal-processing/paper-13-11/)　[全卷目录](/wiki/basics/signal-processing/paper-13/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-13-13/)

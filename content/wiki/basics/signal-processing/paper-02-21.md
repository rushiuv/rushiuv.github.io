{
  "title": "先模拟滤波再采样，数字滤波会翻转哪条谱线",
  "description": "北京航空航天大学 2021 · 第五题第3小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第五题第3小题

已知输入信号

\[
\begin{aligned}f(t)={}&e^{-j35t}+e^{-j25t}\\&+e^{-j15t}+e^{-j5t}+1\\&+e^{j5t}+e^{j15t}\\&+e^{j25t}+e^{j35t}\end{aligned}
\]

通过单位冲激响应为

\[
\begin{aligned}h_{LP}(t)={}&\frac{\sin(10t)}{\pi t}+\frac{\sin(20t)}{\pi t}\\&+\frac{\sin(30t)}{\pi t}\end{aligned}
\]

的模拟滤波器，其输出信号为 \(x(t)\)，即 \(x(t)=f(t)*h_{LP}(t)\)。对信号 \(x(t)\) 进行理想冲激抽样得到离散时间序列 \(x(n)\)，其中抽样频率为 \(\omega_s=50\) 弧度/秒。求序列 \(x(n)\) 通过单位样值响应为

\[
h(n)=\frac{2\sin(\pi n/3)}{\pi n}-\frac{2\sin(2\pi n/3)}{\pi n}
\]

的系统的输出响应 \(y(n)\)，即 \(y(n)=x(n)*h(n)\)。

## 解题过程

输入含直流 1 与角频率 5、15、25、35 rad/s 的余弦各一项，振幅均为 2。模拟响应为

\[
\sum_{a=10,20,30}\sin(at)/(\pi t)
\]

采样角频率 50 rad/s。数字响应为

\[
h[n]=\frac{2\sin(\pi n/3)-2\sin(2\pi n/3)}{\pi n}
\]

求输出，零点取极限。

**第 1 步**　在连续时间中用单位冲激列相乘，频域对应等间距复制。若周期为 \(T\)，则

\[
\Omega_s=2\pi/T,\qquad X_s(j\Omega)=\frac1T\sum_k X(j(\Omega-k\Omega_s))
\]

若改看离散序列的数字频率，用 \(\omega=\Omega T\) 把每秒弧度换成每拍弧度。

**第 2 步**　每个模拟 sinc 对应单位高度低通。

**第 3 步**　直流及四个正频率按顺序落在 3、3、2、1、0 个通带中。

**第 4 步**　采样周期 \(\pi/25\)，代入 \(t=n\pi/25\) 得

\[
\begin{aligned}&x[n]=3+6\cos(\pi n/5)\\&\quad +4\cos(3\pi n/5)+2\cos(\pi n)\end{aligned}
\]

数字滤波器由两个低通相减。

**第 5 步**　绝对频率在 \(\pi/3\) 内增益为 1，介于 \(\pi/3\) 与 \(2\pi/3\) 时为 −1，再往外为 0。

## 作答

因此

\[
y[n]=3+6\cos(\pi n/5)-4\cos(3\pi n/5)
\]

中间频带的负号表示相位翻转。25 rad/s 那项正好落在数字频率 \(\pi\)，最后被滤除。

---

[← 上一问](/wiki/basics/signal-processing/paper-02-20/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-22/)

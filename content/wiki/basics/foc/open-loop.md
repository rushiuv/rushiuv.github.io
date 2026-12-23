---
title: "电压开环是一次连接验收"
weight: 5
description: "用慢慢转动的磁场检查相序、转向和跟随情况。"
layout: "foc-lesson"
foc: true
aliases: ["/topics/foc/open-loop/"]
stage: "从电机到旋转磁场"
lastmod: '2026-12-14'
---

**台架示例。** 试转只给 30 rpm。半秒时机械轴应逐渐接近每秒半圈的速度；打开串口看真实角度。若开环指令在增加、轴的标记始终没走，就先停机。

把轴上的标记转向左边，给控制器一个缓慢的正转命令。如果定子磁场以平滑速度前进，空载转子就能跟着走。此时 MCU 没有用读到的轴角去纠正磁场，所以即使手握住轴使它不动，软件生成的角度仍会继续增加。**能空载转动可以验证接线与相序，手一拦就失去跟随说明开环缺少反馈。** 实际工位通过受控的小负载和记录验证，通电时不要用手直接拦轴。

开环靠软件推进磁场。给定机械目标速度 \(\omega_m^*\)，以它的斜坡值积分成**命令电角**

$$
\theta_{e,\mathrm{cmd}}[k+1]=
\operatorname{wrap}_{2\pi}(\theta_{e,\mathrm{cmd}}[k]+p\,\omega_m^*[k]\Delta t).
$$

空载初始可用随命令电角旋转的固定幅值定子电压（以命令轴为 \(d\)，\(v_q=0\)），把转子拉到合适初始方向，再慢慢升速。反馈角只用来画图和判失步。开环位置把输入换成限速、限加速度的位置轨迹，推进磁场到目标电角；静态负载会留下负载角，转子也可能落在不同机械周期。它适合作为相序、功率桥、转向和电角比例的低速验证步骤。

<figure><a href="/images/foc/openloop.webp" aria-label="查看大图，开环的转子实测角进记录通道。"><img loading="lazy" src="/images/foc/openloop.webp" alt="开环的转子实测角进记录通道。"></a><figcaption>开环的转子实测角进记录通道。</figcaption></figure>

~~~text
dt = elapsed_from_monotonic_timer()
omega_cmd = ramp_toward(omega_cmd, target_rad_s, max_accel * dt)
theta_cmd = wrap_2pi(theta_cmd + pole_pairs * omega_cmd * dt)
pwm_next = modulate(v_align_run, 0, theta_cmd, fresh_vbus)
log(theta_cmd, measured_rotor_angle, valid_phase_currents)
~~~

检查「给正命令时读角同向」「每机械圈通过 \(p\) 个电周期」「电流合乎模型且无逐步爬升」。轻载能转之后，再用实测转子角生成电压矢量，做小幅电压模式验证。固定 \(v_q\) 只在给定转速与负载附近粗略调力；反电动势、绕组电阻和母线变化都会改变真实电流。实际力矩指令应使用下一章的电流反馈。

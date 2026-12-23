---
title: "把整套算法安排到 MCU 的确定性时序"
weight: 11
description: "安排中断、采样与输出更新，让每次计算用上同一时刻的反馈。"
layout: "foc-lesson"
foc: true
aliases: ["/topics/foc/firmware/"]
stage: "从读角到实测"
lastmod: '2026-12-14'
---

电流任务绑定到 PWM 同步采样事件。速度和位置任务采用较慢的独立节拍或计数分频。角度采集可异步，用双缓冲或一致快照发布角度、状态和时间戳，避免 ISR 读到一半新一半旧。记录的是**哪一拍会生效**，而非仅仅「本次中断已算完」。外围通信、打印和非易失存储不占用控制中断时限。

~~~text
on_pwm_adc_ready():
    sample = phase_adc_snapshot()
    angle = last_valid_angle_snapshot()
    if not sample.window_ok or not feedback_fresh(angle):
        enter_validated_fault_path()
        return
    theta_i = angle_at(angle, sample.aperture_time)
    theta_v = angle_at(angle, next_voltage_effective_time)
    i_ab = clarke(remove_offsets(sample))
    i_dq = park(i_ab, theta_i)
    v_raw = current_pi_output(i_reference_snapshot(), i_dq)
    duty, v_allowed = modulate_bounded(v_raw, theta_v, measured_vbus)
    antiwindup_update(v_raw, v_allowed, pwm_period)
    write_pwm_shadow(duty)

on_position_tick(): update_trajectory_and_velocity_reference()
on_speed_tick():    update_velocity_and_limited_current_reference()
on_angle_frame():   validate_decode_timestamp_and_publish()
~~~

系统状态至少覆盖「禁能」「静态校验」「相位对齐」「低能量试转」「闭环运行」「故障」。每次进入闭环前核对角度有效、采样窗和母线许可。停止命令、通信超时与故障触发各有确定的输出状态。PWM 更新必须满足硬件的同步逻辑。最忙工况用调试引脚或硬件周期计数记录 ISR 最坏用时和漏期次数，在串口记录开启时也验证一次。

<figure><a href="/images/foc/bringup.webp" aria-label="查看大图，从静态信号检查推进到可控能量的逐层闭环。"><img loading="lazy" src="/images/foc/bringup.webp" alt="从静态信号检查推进到可控能量的逐层闭环。"></a><figcaption>从静态信号检查推进到可控能量的逐层闭环。</figcaption></figure>

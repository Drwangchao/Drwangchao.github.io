// Topic, year, title, venue, IEEE DOI suffix. IDs follow the project PDF numbers.
const papers = [
  [2, "2026", "Cooperative Multi-Cell Fluid Antenna Systems", "IEEE Network", "MNET.2026.3686182"],
  [0, "2026", "Intelligent Physical Layer Authentication Based on Complex-Valued Neural Networks: Defending Against Pilot Contamination and Clone Attacks", "IEEE Transactions on Wireless Communications", "TWC.2026.3677134"],
  [2, "2026", "Intelligent Cooperative Covert ISAC via Fluid Antennas: A GAN-Optimized Framework", "IEEE Journal of Selected Topics in Signal Processing", "JSTSP.2026.3658184"],
  [1, "2026", "LLM-Driven Design for Fluid Antenna Systems", "IEEE Wireless Communications Letters", "LWC.2025.3647421"],
  [1, "2026", "Reconfigurable Pixel Antennas Meet Fluid Antenna Systems: A Paradigm Shift to Electromagnetic Signal and Information Processing", "IEEE Wireless Communications", "MWC.2025.3625130"],
  [2, "2026", "Fluid Antenna Systems: Redefining Reconfigurable Wireless Communications", "IEEE Journal on Selected Areas in Communications", "JSAC.2025.3632097"],
  [2, "2026", "Toward Transparent Deep Learning: Neural Precoder Design for Downlink RSMA", "IEEE Transactions on Communications", "TCOMM.2025.3626023"],
  [1, "2026", "Large Language Model Empowered Design of Fluid Antenna Systems: Challenges, Frameworks, and Case Studies for 6G", "IEEE Wireless Communications", "MWC.2025.3600949"],
  [1, "2025", "Securing ISAC Against Pilot Spoofing Attack: A Deep Plug-and-Play Countermeasure", "IEEE Wireless Communications Letters", "LWC.2025.3580067"],
  [0, "2025", "A Tutorial on Fluid Antenna System for 6G Networks: Encompassing Communication Theory, Optimization Methods and Hardware Designs", "IEEE Communications Surveys & Tutorials", "COMST.2024.3498855"],
  [1, "2025", "Holographic RIS-Aided Wideband Communication With Beam-Squint Mitigation", "IEEE Transactions on Communications", "TCOMM.2024.3480974"],
  [0, "2026", "KAN-Pointformer: Hierarchical Learning for Covert ISAC in Pixel Reconfigurable Fluid Antenna Systems", "IEEE ICC Workshops", "ICCWorkshops63917.2026.11586387"],
  [0, "2026", "Spatially Non-Stationary Channel Estimation for XL-RIS-Aided MIMO Systems", "IEEE ICC Workshops", "ICCWorkshops63917.2026.11586504"],
  [0, "2025", "Diffusion Model-Driven Channel Estimation for MIMO-FAS", "IEEE Globecom Workshops", "GCWkshps68340.2025.11591062"],
  [1, "2025", "Unsupervised CVNN Hybrid Beamforming for Secure Near-Field THz-ISAC in XL-MIMO", "IEEE GLOBECOM", "GLOBECOM59602.2025.11432723"],
  [2, "2025", "Model-Based Multi-Agent Reinforcement Learning for Joint Port and Precoding Optimization in Multi-Cell Fluid Antenna System", "IEEE VTC-Spring", "VTC2025-SPRING65109.2025.11174936"],
  [2, "2024", "Practical Wiretap Code Design via Integration of Information Theory and Deep Learning", "IEEE Globecom Workshops", "GCWkshp64532.2024.11101598"],
  [0, "2026", "Diffusion Expectation-Maximization for Joint MU-MIMO Channel Estimation and Signal Detection in Fluid Antenna Systems", "IEEE Transactions on Cognitive Communications and Networking", "TCCN.2026.3706698"]
];

const summaries = [
  ['基站预测邻区干扰，提前选择发射端口，让最晚完成传输的用户也能更快收到数据。','Base stations predict interference and schedule antenna ports to reduce the time until the last user finishes.'],
  ['模型从受污染的导频中提取无线信道指纹，帮助接收端辨别冒充合法设备的信号。','A complex-valued network extracts channel fingerprints to distinguish legitimate devices from clones despite pilot contamination.'],
  ['多个基站协同调节天线位置和波束，在探测目标的同时降低通信被察觉的概率。','Cooperating base stations tune antenna positions and beams to sense targets while making transmissions harder to detect.'],
  ['两个大语言模型分别设计和评估天线端口组合规则，寻找满足用户需求的低功率方案。','Two language models design and evaluate port selection rules to meet user requirements with less transmit power.'],
  ['改变金属像素之间的连接就能调整天线。接收机在多种状态间切换，实测误码率随之下降。','Switches reconfigure metallic pixels. A receiver that selects among antenna states achieved lower bit error rates in experiments.'],
  ['这篇综述讨论天线位置、形状和极化方向如何影响通信可靠性与多用户接入。','This review examines how antenna position, shape and polarization affect link reliability and multiple access.'],
  ['把消息分成公共和私有两部分，再用神经网络计算预编码权值，降低多用户同时传输时的计算量。','The transmitter splits messages into common and private streams. An unfolded network reduces the work needed to compute their precoders.'],
  ['大语言模型从场景描述中提取用户需求，把端口选择与发射功率分配转化为优化问题。','Language models extract user requirements from a scenario and formulate an optimization problem for port selection and transmit power.'],
  ['导频受到欺骗时，学习到的信道先验帮助基站重新分配信号能量，减少信息泄漏。','Learned channel priors help a transmitter adjust its precoder under pilot spoofing and limit information leakage.'],
  ['这篇教程介绍如何利用空间相关性，从少量测量推断其他天线位置的信道。','This tutorial explains how spatial correlation enables channel estimation at unobserved antenna positions.'],
  ['给反射面的不同区域设置不同的时延，让宽带信号中各频率的波束重新对准同一方向。','Separate delays across a reflecting surface realign beams at different frequencies across a wide band.'],
  ['分层模型先选天线端口，再调整波束方向，用波束效果反过来改进端口选择。','A hierarchical model selects antenna ports and steers beams, then uses beam performance to refine port selection.'],
  ['利用多条路径共有的可见区域，帮助反射面在局部信号很弱时恢复信道。','Shared visibility regions across paths help recover channels even when some parts of the reflecting surface receive weak signals.'],
  ['扩散模型逐步去噪，并用已测信号校正估计，重建收发端未观测位置的信道。','A diffusion model alternates denoising and measurement correction to reconstruct channels at unobserved transmit and receive ports.'],
  ['复值神经网络联合优化通信和感知波形，在约束定位误差下界的同时提高保密速率。','A complex-valued network designs communication and sensing waveforms to improve secrecy rates subject to a localization error bound.'],
  ['每个基站根据局部信息预测用户状态，协调端口选择与预编码，减少跨小区交互。','Each base station predicts user states from local observations to coordinate port selection and precoding with less feedback.'],
  ['联合设计信源编码与信道编码，让合法接收者更清晰地还原图像，同时降低信息泄漏。','Joint source and channel coding improves image recovery at the intended receiver while limiting information leakage.'],
  ['接收机反复利用已检测的数据修正信道估计，帮助分离多个用户同时上传的信号。','The receiver repeatedly uses detected data to refine channel estimates and separate simultaneous uplink signals.']
];

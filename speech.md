# Mobile OS Presentation Speech

## Intro - About 1 minute

Hi everyone. Today I am presenting my case study on mobile operating systems, or Mobile OS. This case study compares Android and iOS, not just as two popular phone systems, but as two completely different philosophies of how a mobile device should behave.

The main idea of my presentation is simple: both Android and iOS are built to make phones reliable, useful, and fast, but they solve that challenge in very different ways. Android is built around openness, flexibility, and multitasking. iOS is built around control, security, and consistency. So instead of asking which one is absolutely better, I am looking at how each system makes different trade-offs.

In this presentation, I will explain what a mobile operating system is, then move through the main features of Android and iOS, the foundation each system is built on, the architecture behind process management, and finally the real-world impact of these design choices. By the end, the comparison should make it clear why both systems are successful, even though they work in opposite ways.

## Chapter 1 - The Mobile OS - About 1 minute 30 seconds

First, what is a mobile operating system? A mobile operating system is the software interface that manages the hardware of a mobile device and allows the user to interact with it. It controls things like the touchscreen, apps, memory, battery usage, and system-level security. In simple terms, it is the layer that turns a phone from just a piece of hardware into a usable digital device.

Examples of mobile operating systems include Android, iOS, Symbian, and Windows Phone OS. Some of these are still relevant today, and some are mostly part of mobile history, but they all show that mobile operating systems have always been central to how phones work.

Now let us look at Android. Android is the open ecosystem. It was developed by Google and launched in 2008 as an open-source operating system. One of the biggest reasons Android became so dominant is that it can run on a huge variety of devices. It is hardware-independent, so it does not belong to one single phone model or one single brand. That is why Android can be found on phones from Samsung, Xiaomi, Motorola, and many others.

This flexibility means Android can scale across the market. It can power low-cost entry-level smartphones, mid-range devices, and even premium foldable phones. So Android is not limited to one design style. It adapts to the hardware.

iOS is the opposite. Apple launched iOS in 2007, and it is a closed-source, proprietary operating system. It runs only on Apple hardware, especially the iPhone. Apple controls both the hardware and the software, so the whole device is designed as one integrated system. That is why iOS feels so consistent from one model to another. Apple calls this approach a walled garden, because everything is carefully controlled. That control improves security and consistency, but it also limits freedom.

## Chapter 2 - Features - About 1 minute 45 seconds

In the features chapter, I compare how Android and iOS behave in daily use. This is the part where the user experience becomes very visible.

Android is known for freedom and multitasking. Users can deeply customize the interface by changing launchers, rearranging layouts, setting default apps, and adjusting core settings. This gives Android users a much more personal experience, because the phone can be shaped to fit the user instead of forcing the user to fit the phone.

Android also allows sideloading. That means users can install APK files from outside the official Google Play Store. For power users, this is important because it gives more control over where apps come from and what can be installed. It is one of the clearest signs that Android trusts the user more than a closed system would.

Another major feature is true background multitasking. Android allows applications to keep running tasks in the background, which is very useful for downloads, navigation, media playback, and other long-running tasks. It also has an open file system that feels closer to a traditional PC-style file manager, so users can manage files more directly.

iOS follows a different logic. It is designed for consistency and security. Whether someone uses an iPhone 11 or an iPhone 15, the interface and user experience remain very similar. That consistency matters because it reduces confusion and makes the system easier to trust.

Apple also uses strict app security. Every app must go through a review process before entering the App Store, which helps reduce malware and unwanted behavior. iOS uses sandboxing, which means every app is locked inside its own digital environment and cannot freely access the rest of the system. On top of that, iOS restricts background activity to protect battery life and keep performance stable.

So in this chapter, Android stands for flexibility and control in the hands of the user, while iOS stands for security and consistency controlled by the system.

## Chapter 3 - Foundation - About 1 minute 30 seconds

The foundation chapter explains why Android and iOS behave so differently. The way each system was built at the core affects everything that happens on top of it.

Android is built on a highly modified version of the Linux kernel. Linux originally came from the world of desktop computers and servers, where power and background processing mattered more than battery life. That means the original Linux mindset was not designed for a phone that needs to save energy all day.

To solve this problem, Android introduced wakelocks. A wakelock allows the CPU to wake up, complete a task, and then go back to sleep immediately. This is useful because it gives Android strong background power management without losing the ability to do serious work. In practical terms, Android can support heavy, complex computing in the background, but the trade-off is that it often needs more battery power to keep that freedom alive.

iOS, however, is built on Darwin, which is a Unix-like core that Apple customized specifically for mobile devices. The key difference is that iOS was not forced to adapt a desktop-style operating system later. It was built from the beginning for a device with limited RAM, a small battery, and the need for smooth, controlled performance.

Darwin is strict by design. It blocks apps from core system files and keeps the operating system tightly protected. That strictness improves reliability because fewer things are allowed to go wrong. The result is very good standby battery life and smooth performance. The system gives the user less freedom, but it returns that limitation with stability and efficiency.

So this chapter shows an important contrast: Android grew into mobile from a broader software base, while iOS was designed as mobile first.

## Chapter 4 - Architecture - About 2 minutes 15 seconds

This is one of the most important chapters because it focuses on process management. In other words, it explains what happens when apps are running, when memory gets full, and how the phone protects itself.

On the Android side, the architecture uses the Low Memory Killer, or LMK. Because Android allows true background processing, apps can continue running even after you move away from them. For example, a maps app can keep navigating, a download can keep running, or a music app can keep playing. This is powerful, but it also creates pressure on RAM.

The trade-off is that RAM fills up quickly. If the memory becomes too full, the phone can freeze or crash. So Android needs a system that watches memory all the time. That is where the Low Memory Killer comes in. LMK constantly monitors RAM and assigns each app an OOM, or Out Of Memory, score. The app in front gets the highest priority, because it is the one the user is actively using. Apps that have been in the background for a long time get lower scores.

When memory becomes critically low, the Low Memory Killer silently removes those low-priority background apps to free space. This means Android tries to preserve activity first and clean up later. It is a very practical system for users who want background work and multitasking.

On the iOS side, the architecture works differently. Apple uses a freeze and suspend model. The moment you leave an app, iOS pauses it immediately. The app state is saved, but the app gets no CPU attention. This is why iOS feels so clean and controlled. It does not let apps keep using resources freely in the background.

If the system suddenly needs more memory, iOS does not need to fight with active background processes. It simply removes the frozen app from RAM. That is the key difference: Android manages pressure after it appears, while iOS prevents the pressure from building too much in the first place.

When you return to an app on iOS, it reloads from the saved state. So it looks like multitasking, but it is actually controlled state-saving. The app remembers where you left off, but it is not actively running the entire time. This architecture is one of the reasons iOS feels smooth and battery-friendly, even if it is less flexible.

The image on this page helps show the comparison clearly. Android is more active and more open, but it needs cleanup. iOS is more controlled and more restrictive, but it avoids many problems before they start.

## Chapter 5 - Real-World Impact and Conclusion - About 1 minute

In the real world, these design choices affect performance every day. One of the most interesting examples is memory efficiency. Because iOS freezes apps so aggressively, an iPhone with 8GB of RAM can often feel faster than an Android phone with 12GB of RAM. That does not mean Android is weaker. It means the two systems are measuring performance differently. iOS focuses on efficiency, while Android depends more on hardware power and freedom.

The same difference appears in multitasking. If someone needs to render a video in the background while browsing the web, Android is usually the better choice because it allows more active background work. But if someone wants maximum standby battery life and very little background lag, iOS has the advantage.

So my conclusion is that there is no single best mobile operating system. Android chose freedom, flexibility, and multitasking. iOS chose strict control, security, and integration. Android is better for users who want control and background power. iOS is better for users who want consistency, battery efficiency, and a tightly managed experience.

Both systems are successful because they solve the same problem in different ways. That is the main lesson of this case study: in technology, the best design is not always the one with the most freedom or the most control, but the one that matches the goals of the system. Thank you for watching my presentation.

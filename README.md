原生ReactNative和使用expo开发的区别？

安装ios和Android模拟器
ios模拟器
Xcode只能在macos上安装，windows用户无法安装，使用windows用户只能用iphone真机开发
同时推荐安装“oh my zsh”增强命令行插件 ohmyz.sh 安装后mac的命令行更好用
![alt text](image.png)
安装Homebrew，这个工具是用来安装macos上的各种命令行工具的，类似于ubunt上面的apt命令
安装watchman，用来监听文件更改

安卓模拟器
需要安装 Android studio（https://developer.android.google.cn/?hl=zh-cn）
最好确保全程安全上网，避免在安装模拟器的时候卡主
安装完成后启动，选择 SDK manager
![alt text](image-1.png)
可以查看安卓模拟器以及sdk 工具
![alt text](image-2.png)
![alt text](image-3.png)
配置环境变量,配置完成后必须重启

检查环境
![alt text](image-4.png)

查看设备
![alt text](image-5.png)

查看虚拟设备
启动虚拟设备

启动项目
按住a，等待expo go安装完成
预览

建议直接使用macos开发，安装ios模拟器，方便简单直接
Android厂商因为都有各家的定制开发魔改，导致模拟器的效果跟实际上可能有差别，
同时安卓模拟器非常吃内存和电脑配置，使用体验比较差，建议直接使用真机开发

快捷指令
![alt text](image-6.png)

rn中的样式不是css而是js对象，设置样式都是对象属性，可以设置行内样式
多个样式时，后面的会把前面的杨师傅改掉

hook
usestate
useEffect
usereducer
usecontext

![alt text](image.png)

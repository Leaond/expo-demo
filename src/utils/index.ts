// 接口返回的图片地址是 http://localhost:3000/...，在模拟器 / 真机里 localhost 指向设备自身，
// 需要换成宿主机的局域网 IP（host 取自 EXPO_PUBLIC_API_URL，图片服务端口 3000 保持不变）
const API_HOST = process.env.EXPO_PUBLIC_API_URL?.trim().match(/^https?:\/\/([^/:]+)/)?.[1]
export const resolveImageUrl = (url: string) =>
  API_HOST ? url.replace(/^(https?:\/\/)(localhost|127\.0\.0\.1)/, `$1${API_HOST}`) : url

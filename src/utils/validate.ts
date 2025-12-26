import apiFuns from "./apiFuns";
import type { SimpleProdType } from "@/assets/dataType";

// 验证手机号
export const validatePhone = (phone: string): boolean => {
  const reg = /^1[3-9]\d{9}$/; // 简单的手机号正则
  return reg.test(phone);
};

// 验证密码
export const validatePassword = (password: string): boolean => {
  const reg = /^[A-Za-z0-9]{6,20}$/; // 6-20位字母或数字
  return reg.test(password);
};
// 验证验证码
export const validateCode = (code: string): boolean => {
  const reg = /^\d{6}$/; // 6位数字
  return reg.test(code);
};

export  function isValidTrackingNumber(trackingNumber: string): boolean {
  // 基本规则：长度通常在8-20位之间，只包含字母和数字
  const regex = /^[A-Za-z0-9]{8,20}$/;
  return regex.test(trackingNumber);
}

//转成图片列表
export const imgs = (img:string)=>{
	if(typeof img == 'string'){
		return img.split(',');
	}
	return ['']
}

//复制到粘贴板
export const copyTxt = (txt?:string|number)=>{
	if(txt!=undefined){
	uni.setClipboardData({
			data: txt.toString(),
			success: () => {
				uni.showToast({
					title: '复制成功',
					icon: 'none'
				});
			},
			fail: (e) => {
				console.log('复制失败',e)
				uni.showToast({
					title: '复制失败',
					icon: 'none'
				});
			}
		})}
}
	//处理抽奖结果
export const formatRes=(txt:string)=>{
		const txtList = txt.split(',');
		const res:SimpleProdType = {
			name:txtList[0],
			img:txtList[1]
		}
		return res
	}
	
	import { useUserStore } from "@/store/user";
	const uStore = useUserStore();
	export const loadUserInfo = async(token:string)=>{
		const res  = await apiFuns.getUserInfo(token)
		if(res!=null){
			uStore.setUserInfo(res);
		}
	}
	
	// /**
	//  * 兼容iOS的日期解析
	//  * @param {string} dateStr - 原始日期字符串 "2025-04-24 15:28:35"
	//  * @returns {Date}
	//  */
	// export function parseCompatibleDate(dateStr:string) {
	//   // 替换空格为T（ISO 8601格式）
	//   const isoStr = dateStr.replace(' ', 'T');
	//   return new Date(isoStr);
	// }
	
	// /**
	//  * 格式化日期显示
	//  * @param {Date} date 
	//  * @returns {string} "2025-04-24 15:28:35"
	//  */
	// export function formatDate(date: { getFullYear: () => any; getMonth: () => number; getDate: () => any; getHours: () => any; getMinutes: () => any; getSeconds: () => any; }) {
	//   const pad = (n: number) => n.toString().padStart(2, '0');
	//   return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
	// }
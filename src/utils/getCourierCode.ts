// types.ts
export interface DeliveryCompany {
  delivery_id: string;
  delivery_name: string;
}

// courierUtils.ts
// import { DeliveryCompany } from './types';

// 物流公司编码映射（可缓存或从 get_delivery_list 获取）
const DELIVERY_COMPANIES: DeliveryCompany[] = [
  { delivery_id: "SF", delivery_name: "顺丰速运" },
  { delivery_id: "YZPY", delivery_name: "邮政快递包裹" },
  { delivery_id: "YTO", delivery_name: "圆通速递" },
  { delivery_id: "YD", delivery_name: "韵达快递" },
  { delivery_id: "STO", delivery_name: "申通快递" },
  { delivery_id: "ZTO", delivery_name: "中通快递" },
  { delivery_id: "JD", delivery_name: "京东快递" },
  { delivery_id: "DBL", delivery_name: "德邦快递" },
];

/**
 * 根据快递单号自动匹配快递公司编码
 * @param trackingNumber 快递单号（如 "SF123456789"、"YT123456789"）
 * @returns 匹配的快递公司编码（如 "SF"、"YTO"），未匹配返回空字符串
 */
export function getCourierCode(trackingNumber: string): string {
  if (!trackingNumber) return "";

  // 常见快递单号前缀匹配规则
  const prefixPatterns: Record<string, string> = {
    "SF": "SF",      // 顺丰
    "YT": "YTO",     // 圆通
    "YZ": "YZPY",    // 邮政
    "YD": "YD",      // 韵达
    "ST": "STO",     // 申通
    "ZT": "ZTO",     // 中通
    "JD": "JD",      // 京东
    "DB": "DBL",     // 德邦
  };

  // 提取快递单号前 2-3 位字母（大写）
  const prefix = trackingNumber.substring(0, 2).toUpperCase();

  // 1. 先尝试精确匹配前缀（如 "SF" -> "SF"）
  const matchedCode = prefixPatterns[prefix];
  if (matchedCode) return matchedCode;

  // 2. 如果没有匹配，再遍历所有物流公司编码，检查单号是否包含公司标识
  for (const company of DELIVERY_COMPANIES) {
    if (trackingNumber.toUpperCase().includes(company.delivery_id)) {
      return company.delivery_id;
    }
  }

  // 3. 仍未匹配，返回空字符串（或可抛出错误）
  return "";
}
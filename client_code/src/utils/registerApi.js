/**
 * 用户端注册校验 API
 * 字段映射：yonghuzhanghao(账号) / lianxidianhua(联系电话)
 */
import http from '@/utils/http'

export function checkAccountExist(yonghuzhanghao) {
  return http.post('yonghu/checkAccount', { yonghuzhanghao })
}

export function checkPhoneExist(lianxidianhua) {
  return http.post('yonghu/checkPhone', { lianxidianhua })
}

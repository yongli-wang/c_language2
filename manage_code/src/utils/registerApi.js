/**
 * 管理端教师注册校验 API
 * 字段映射：jiaoshigonghao(工号) / lianxidianhua(联系电话)
 */
import http from '@/utils/http'

export function checkWorkIdExist(jiaoshigonghao) {
  return http.post('jiaoshi/checkWorkId', { jiaoshigonghao })
}

export function checkPhoneExist(lianxidianhua) {
  return http.post('jiaoshi/checkPhone', { lianxidianhua })
}

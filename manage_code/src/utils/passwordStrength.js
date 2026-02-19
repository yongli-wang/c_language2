/**
 * 密碼強度計算工具（管理端 manage_code）
 * 規則：length(8-20)、lowercase、uppercase、number、special(!@#$%)
 * 強度：0弱(<3) 紅色 | 1中(3-4) 橙色 | 2強(5) 綠色
 */
export const STRENGTH_LEVELS = [
  { label: '弱', color: '#ff4949', minRules: 0, maxRules: 2 },
  { label: '中', color: '#ff9800', minRules: 3, maxRules: 4 },
  { label: '强', color: '#13ce66', minRules: 5, maxRules: 5 }
]

export const RULE_NAMES = {
  length: '8-20字符',
  lowercase: '小写字母',
  uppercase: '大写字母',
  number: '数字',
  special: '特殊字符(!@#$%)'
}

export function checkPasswordStrength(password) {
  if (!password || typeof password !== 'string') {
    return { level: -1, rules: {}, passedCount: 0, levelInfo: null }
  }
  const pwd = password
  const rules = {
    length: pwd.length >= 8 && pwd.length <= 20,
    lowercase: /[a-z]/.test(pwd),
    uppercase: /[A-Z]/.test(pwd),
    number: /\d/.test(pwd),
    special: /[!@#$%]/.test(pwd)
  }
  const passedCount = Object.values(rules).filter(Boolean).length
  let level = -1
  if (passedCount >= 5) level = 2
  else if (passedCount >= 3) level = 1
  else if (passedCount > 0) level = 0
  const levelInfo = level >= 0 ? STRENGTH_LEVELS[level] : null
  return { level, rules, passedCount, levelInfo }
}

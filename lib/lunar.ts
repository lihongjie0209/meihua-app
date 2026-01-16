import { Solar, Lunar } from 'lunar-javascript';

export interface LunarDate {
  year: number;
  month: number;
  day: number;
  hour: number;
  yearBranch: number; // 年地支数
  monthNumber: number; // 农历月份
  dayNumber: number; // 农历日期
  hourBranch: number; // 时地支数
}

/**
 * 地支映射表
 */
const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/**
 * 获取地支对应的数字（1-12）
 */
function getBranchNumber(branch: string): number {
  const index = EARTHLY_BRANCHES.indexOf(branch);
  return index === -1 ? 1 : index + 1;
}

/**
 * 根据小时数获取时辰地支数
 */
function getHourBranch(hour: number): number {
  // 23:00-00:59 为子时（1）
  // 01:00-02:59 为丑时（2）
  // 03:00-04:59 为寅时（3）
  // 05:00-06:59 为卯时（4）
  // 07:00-08:59 为辰时（5）
  // 09:00-10:59 为巳时（6）
  // 11:00-12:59 为午时（7）
  // 13:00-14:59 为未时（8）
  // 15:00-16:59 为申时（9）
  // 17:00-18:59 为酉时（10）
  // 19:00-20:59 为戌时（11）
  // 21:00-22:59 为亥时（12）
  
  if (hour >= 23 || hour < 1) return 1;  // 子时
  if (hour >= 1 && hour < 3) return 2;   // 丑时
  if (hour >= 3 && hour < 5) return 3;   // 寅时
  if (hour >= 5 && hour < 7) return 4;   // 卯时
  if (hour >= 7 && hour < 9) return 5;   // 辰时
  if (hour >= 9 && hour < 11) return 6;  // 巳时
  if (hour >= 11 && hour < 13) return 7; // 午时
  if (hour >= 13 && hour < 15) return 8; // 未时
  if (hour >= 15 && hour < 17) return 9; // 申时
  if (hour >= 17 && hour < 19) return 10; // 酉时
  if (hour >= 19 && hour < 21) return 11; // 戌时
  if (hour >= 21 && hour < 23) return 12; // 亥时
  
  return 1;
}

/**
 * 公历转农历
 */
export function solarToLunar(date: Date): LunarDate {
  const solar = Solar.fromDate(date);
  const lunar = solar.getLunar();
  
  // 获取年干支信息，提取地支（第二个字符）
  const yearGanZhi = lunar.getYearInGanZhiExact();
  const yearBranch = getBranchNumber(yearGanZhi.charAt(1));
  
  // 获取农历月份（1-12）
  const monthNumber = lunar.getMonth();
  
  // 获取农历日期
  const dayNumber = lunar.getDay();
  
  // 获取时辰地支
  const hourBranch = getHourBranch(date.getHours());
  
  // 获取农历年份
  let year = lunar.getYear();
  
  return {
    year,
    month: monthNumber,
    day: dayNumber,
    hour: date.getHours(),
    yearBranch,
    monthNumber,
    dayNumber,
    hourBranch,
  };
}

/**
 * 获取当前时间的农历信息
 */
export function getCurrentLunarDate(): LunarDate {
  return solarToLunar(new Date());
}

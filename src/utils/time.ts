import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(relativeTime)
dayjs.extend(utc)
dayjs.extend(timezone)

const tz = 'Asia/Ho_Chi_Minh'
const formatDates = 'DD/MM/YYYY HH:mm:ss'
const formatDateWithoutTimes = 'DD/MM/YYYY'

export const formatDate = (time: string | Date, format?: string): string => {
  return dayjs(time)
    .tz(tz)
    .format(format || formatDates)
}

export const formatDateWithoutTime = (time: string | Date): string => {
  return dayjs(time).tz(tz).format(formatDateWithoutTimes)
}

export const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)

  if (hours > 0) {
    return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
  }

  if (minutes > 0) {
    return secs > 0 ? `${minutes}m ${secs}s` : `${minutes}m`
  }

  return `${secs}s`
}

export const getLastActiveText = (lastLoginDate: string): string => {
  return dayjs(lastLoginDate).tz(tz).fromNow()
}

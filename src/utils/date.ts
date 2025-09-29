import dayjs from 'dayjs'

export const toIsoDate = (value: dayjs.ConfigType) => dayjs(value).format('YYYY-MM-DD')
export const toIsoDateTime = (value: dayjs.ConfigType) => dayjs(value).toISOString()


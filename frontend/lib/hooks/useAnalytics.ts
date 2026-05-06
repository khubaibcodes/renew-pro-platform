import { useQuery } from '@tanstack/react-query'
import { analyticsAPI } from '../api/services'

export const useAnalytics = () =>
  useQuery({
    queryKey: ['analytics', 'stats'],
    queryFn: async () => {
      const { data } = await analyticsAPI.getStats()
      return data
    },
    refetchInterval: 30_000,
  })

export const useVisitorTrend = (period: 'daily' | 'weekly' | 'monthly' = 'weekly') =>
  useQuery({
    queryKey: ['analytics', 'visitors', period],
    queryFn: async () => {
      const { data } = await analyticsAPI.getVisitorTrend(period)
      return data
    },
    refetchInterval: 60_000,
  })

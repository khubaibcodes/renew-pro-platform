import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { servicesAPI } from '../api/services'

export const useServices = () =>
  useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data } = await servicesAPI.getAll()
      return data
    },
  })

export const useService = (slug: string) =>
  useQuery({
    queryKey: ['service', slug],
    queryFn: async () => {
      const { data } = await servicesAPI.getBySlug(slug)
      return data
    },
    enabled: !!slug,
  })

export const useDeleteService = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => servicesAPI.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['services'] }),
  })
}

export const useToggleService = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      servicesAPI.toggleActive(id, active),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['services'] }),
  })
}

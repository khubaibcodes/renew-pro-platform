import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { appointmentsAPI } from '../api/services'

export const useAppointments = (status?: string) =>
  useQuery({
    queryKey: ['appointments', status],
    queryFn: async () => {
      const { data } = await appointmentsAPI.getAll({ status })
      return data
    },
  })

export const useUpdateAppointmentStatus = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      appointmentsAPI.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['appointments'] }),
  })
}

import React, { createContext, useContext, useState, useCallback } from 'react'

export interface ActiveOrder {
  id: string
  serviceId: string
  serviceName: string
  serviceIcon: string
  optionLabel: string
  guests: number
  total: number
  status: 'confirmed' | 'preparing' | 'on_the_way' | 'arrived'
  etaMinutes: number
  startedAt: number // timestamp
}

interface OrderContextType {
  activeOrder: ActiveOrder | null
  placeOrder: (order: Omit<ActiveOrder, 'id' | 'startedAt'>) => void
  clearOrder: () => void
}

const OrderContext = createContext<OrderContextType>({
  activeOrder: null,
  placeOrder: () => {},
  clearOrder: () => {},
})

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null)

  const placeOrder = useCallback((order: Omit<ActiveOrder, 'id' | 'startedAt'>) => {
    setActiveOrder({
      ...order,
      id: Date.now().toString(),
      startedAt: Date.now(),
    })
  }, [])

  const clearOrder = useCallback(() => setActiveOrder(null), [])

  return (
    <OrderContext.Provider value={{ activeOrder, placeOrder, clearOrder }}>
      {children}
    </OrderContext.Provider>
  )
}

export function useOrder() {
  return useContext(OrderContext)
}

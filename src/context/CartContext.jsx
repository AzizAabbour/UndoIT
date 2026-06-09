import { createContext, useContext, useState, useCallback } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('edupink-cart')
    return saved ? JSON.parse(saved) : []
  })

  const save = (newItems) => {
    setItems(newItems)
    localStorage.setItem('edupink-cart', JSON.stringify(newItems))
  }

  const addToCart = useCallback((course) => {
    setItems(prev => {
      if (prev.find(item => item.id === course.id)) return prev
      const updated = [...prev, course]
      localStorage.setItem('edupink-cart', JSON.stringify(updated))
      return updated
    })
  }, [])

  const removeFromCart = useCallback((courseId) => {
    setItems(prev => {
      const updated = prev.filter(item => item.id !== courseId)
      localStorage.setItem('edupink-cart', JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearCart = useCallback(() => {
    save([])
  }, [])

  const isInCart = useCallback((courseId) => {
    return items.some(item => item.id === courseId)
  }, [items])

  const total = items.reduce((sum, item) => sum + (item.price || 0), 0)
  const count = items.length

  return (
    <CartContext.Provider value={{
      items, count, total, addToCart, removeFromCart, clearCart, isInCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}

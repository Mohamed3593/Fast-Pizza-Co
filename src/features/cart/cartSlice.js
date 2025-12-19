import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    cart:[]
    /*cart: [
        {
            pizzaId: "12",
            name: "Mediterranean",
            quantity: 2,
            unitPrice: 16,
            totalPrice: 32,
        }
    ]*/
}
const cartSlice = createSlice(
    {
        name: "cart",
        initialState,
        reducers: {
            addItem(state, action) {
                state.cart.push(action.payload)
            },
            deleteItem(state, action) {
                state.cart=state.cart.filter(item=>item.pizzaId!==action.payload)
            },
            increaseItemQuantity(state, action) {
                const item = state.cart.find(item => item.pizzaId === action.payload)
                item.quantity++
                item.totalPrice = item.quantity * item.unitPrice
            },
            decreaseItemQuantity(state, action) {
                const item = state.cart.find(item => item.pizzaId === action.payload)
                if (item.quantity > 1) {
                    item.quantity--
                    item.totalPrice = item.quantity * item.unitPrice
                }
            },
            clearCart(state) {
                state.cart = []
            },

        }
    }
)

const { addItem, deleteItem, increaseItemQuantity, decreaseItemQuantity, clearCart } = cartSlice.actions

export { addItem, deleteItem, increaseItemQuantity, decreaseItemQuantity, clearCart }

export default cartSlice.reducer
export const getCurrentQuentityById = id => state => state.cart.cart.find(i => i.pizzaId === id)?.quantity ?? 0
export const getTotalCartPrice= state=>state.cart.cart.reduce((sum,item)=>sum+item.totalPrice,0)
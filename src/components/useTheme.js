import {create} from 'zustand'
import { useEffect } from 'react'


const useTheme = create((set)=>{
    return {
        theme:"light",
        setTheme:(newTheme)=>{
            set({theme: newTheme})
        }
    }
})

export default useTheme;
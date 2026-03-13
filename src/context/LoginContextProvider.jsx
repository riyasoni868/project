import React from 'react'
import { createContext , useState } from 'react'
export let loginContext =  createContext()
function LoginContextProvider({children}) {
  let [isLogin , setIsLogin] =  useState(false)
  return (
    <div>
    <loginContext.Provider value={{isLogin , setIsLogin}}>
      {children}
    </loginContext.Provider>
    </div>
  )
}

export default LoginContextProvider

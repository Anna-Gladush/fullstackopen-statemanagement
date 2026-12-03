import { createContext, useState } from "react"

const NotificationContext = createContext()

export default NotificationContext

export const NotificationContextProvider = (props) => {
  const [message, setMessage] = useState('')

  const notificationFn = async (mes) => {
    setMessage(mes)
    await new Promise(res => setTimeout(res, 5000))
    setMessage('')
  }
  return (
    <NotificationContext.Provider value={{ message, setMessage, notificationFn }}>
      {props.children}
    </NotificationContext.Provider>
  )
}
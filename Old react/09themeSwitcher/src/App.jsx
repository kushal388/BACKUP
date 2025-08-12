import { useEffect, useState } from 'react'
import Card from './components/Card'
import ThemeBtn from './components/ThemeBtn'
import './App.css'
import { ThemeProvider } from './context/Theme'

function App() {

  //{themeMode, lightTheme, darkTheme}
  // we didnt define any of the methods above
  // if we just define the methods with same name the functonality will automatically move
   
  const [themeMode, setThemeMode] = useState("light")

  const lightTheme = () => {
    setThemeMode("light")
  }

  const darkTheme = () => {
    setThemeMode("dark")
  }

  // actuall change in theme

  useEffect(() => {
    document.querySelector('html').classList.remove("dark","light")
    document.querySelector('html').classList.add(themeMode)
  }, [themeMode])
  

  return (
    
      <ThemeProvider value={{themeMode, lightTheme, darkTheme}}>
      <div className="flex flex-wrap min-h-screen items-center">
          <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        {/* themebtm */}
                        <ThemeBtn/>
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                    {/* card */}
                    <Card/>

                    </div>
          </div>
      </div>      
      </ThemeProvider>

  )
}

export default App




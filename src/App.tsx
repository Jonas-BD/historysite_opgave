import './App.scss'
import { MainLayout } from './layout/mainLayout'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Today } from './Pages/Today/Today'
import { Since } from './Pages/Since/Since'
import { Date } from './Pages/Date/Date'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainLayout />}>
          <Route index element={<Today />} />
          <Route path='/today' element={<Today />} />
          <Route path='/since' element={<Since />} />
          <Route path='/bydate' element={<Date />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

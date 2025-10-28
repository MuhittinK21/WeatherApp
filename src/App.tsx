import React from 'react'
import WeatherDashboard from './pages/weatherDashboard'
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import CityPage from './pages/city-page'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5mins.
      gcTime: 10 * 60 * 1000, // 10mins.
      retry: false,
      refetchOnWindowFocus: false,
    }
  }
});

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<WeatherDashboard />}/>
        <Route path="/city/:cityName" element={<CityPage />}/>
      </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />



      <footer className="mt-8 text-sm text-center text-gray-300">Fetching weather API Application, created by MOHI EDDIN ALKADMANI</footer>
    </QueryClientProvider>
  )
}

export default App

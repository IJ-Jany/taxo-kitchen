import Heading from './Heading'
import './App.css'
import Logo from './Logo'
import Navbar from './Navbar'
import States from './States'
import { Suspense } from 'react'
import OrderContainer from './OrderContainer'

const loadOrders = ()=> {return fetch("/orders.json").then (res => res.json())}


function App() {
 const orderPromise = loadOrders()
  return (
    <>
    <header className='w-11/12 mx-auto py-2'>
      <Navbar></Navbar>
    </header>
    <section>
      <Heading title={`Kitchen Room`}></Heading>
    </section>
    <section>
    <Suspense fallback={'orders are loading'}>
      <OrderContainer orderPromise={orderPromise}></OrderContainer>
    </Suspense>
    </section>
        </>
      )
    }

export default App

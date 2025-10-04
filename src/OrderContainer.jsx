import React, { use, useState } from 'react';
import States from './States';
import OrderCard from './OrderCard';
import CookingCard from './CookingCard';
import ReadyCard from './ReadyCard';

const OrderContainer = ({orderPromise}) => {
    const data = use(orderPromise)
   const [cooking, setCooking] = useState([])
   const [ready, setReady] = useState([])
   //remove
   const [finalOrder, setFinalOrder] = useState(data)

    const handleOrder = ( order) => {
        const exist = cooking.find(item => item.id == order.id)
        if(exist){
           alert("Already Cooking!!") 
           return
        }
    const newCooking = [...cooking, order]
    setCooking(newCooking)
    
   }

   const handleCooking = (order) => {
        const newReady =[...ready, order]
        setReady(newReady)
        const remaining = cooking.filter(item=> item.id !== order.id)
        setCooking(remaining)
        //remove

        const remainingOrders = finalOrder.filter((item) => item.id !== order.id)
        setFinalOrder(remainingOrders)

   }
    return (
        <div>
            <States readyTotal ={ready.length} cookingTotal={cooking.length} orderTotal={finalOrder.length}></States>
            <section className='w-11/12 mx-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-5'>
            <div className='lg:col-span-7'>
            <h2 className='font-bold text-4xl'>Current Orders</h2>
            {
                finalOrder.map(order => (
                <OrderCard handleOrder={handleOrder} key={order.id} order={order}></OrderCard>
                ))
            }
            </div>
            <div className='lg:col-span-5 space-y-5'>
            <h2 className='font-bold text-4xl'>Cooking Now</h2>
            <div className='shadow p-10 space-y-5'>
                {
                    cooking.map(order=> (
                        <CookingCard handleCooking={handleCooking} order={order} key={order.id}></CookingCard>
                    )
                    )
                }
            </div>
            <h2 className='font-bold text-4xl'>Order Ready</h2>
            <div className='shadow p-10 space-y-5'>
                {
                    ready.map(order=> (
                        <ReadyCard  order={order} key={order.id}></ReadyCard>
                    )
                    )
                }
            </div>
            </div>
            </section>
                </div>
            );
        };

export default OrderContainer;
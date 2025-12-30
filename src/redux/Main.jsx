import React from 'react'
import { CustomerAdd } from './CustomerAdd'
import { Provider } from 'react-redux'
import { CustomerView } from './CustomerView'
import { store } from './Store'

export const Main = () => {
  return (
    <div>
        <Provider store={store}>
           <center>
            <h1>this is web page</h1>
            <CustomerAdd/>
            <CustomerView/>
           </center>
        </Provider>
    </div>
  )
}

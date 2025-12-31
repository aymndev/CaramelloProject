import React from 'react';
import './App.css';
import Header from './components/Header'
import Balance from './components/Balance'
import IncomeExpenses from './components/incomeExpenses';
import TransactioList from './components/TransactioList';
import AddTransaction from './components/AddTransaction';
function App() {
  return (
    <div>
      <Header/>
      <div className="container"> 
        <Balance/>
        <IncomeExpenses/>
        <TransactioList/>
        <AddTransaction/>
      </div>



    </div>
  );
}

export default App;
